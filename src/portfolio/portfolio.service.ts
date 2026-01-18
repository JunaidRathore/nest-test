import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePortfolioDto } from './dto/create-portfolio.dto';
import { UpdatePortfolioDto } from './dto/update-portfolio.dto';
import { Portfolio } from './portfolio.entity';

@Injectable()
export class PortfolioService {
  private portfolios: Portfolio[] = [];
  private nextId = 1;

  create(createPortfolioDto: CreatePortfolioDto): Portfolio {
    const newPortfolio: Portfolio = {
      id: this.nextId++,
      ...createPortfolioDto,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.portfolios.push(newPortfolio);
    return newPortfolio;
  }

  findAll(): Portfolio[] {
    return this.portfolios;
  }

  findOne(id: number): Portfolio {
    const portfolio = this.portfolios.find((p) => p.id === id);
    if (!portfolio) {
      throw new NotFoundException(`Portfolio with ID ${id} not found`);
    }
    return portfolio;
  }

  update(id: number, updatePortfolioDto: UpdatePortfolioDto): Portfolio {
    const portfolioIndex = this.portfolios.findIndex((p) => p.id === id);
    if (portfolioIndex === -1) {
      throw new NotFoundException(`Portfolio with ID ${id} not found`);
    }

    this.portfolios[portfolioIndex] = {
      ...this.portfolios[portfolioIndex],
      ...updatePortfolioDto,
      updatedAt: new Date(),
    };

    return this.portfolios[portfolioIndex];
  }

  remove(id: number): void {
    const portfolioIndex = this.portfolios.findIndex((p) => p.id === id);
    if (portfolioIndex === -1) {
      throw new NotFoundException(`Portfolio with ID ${id} not found`);
    }
    this.portfolios.splice(portfolioIndex, 1);
  }
}
