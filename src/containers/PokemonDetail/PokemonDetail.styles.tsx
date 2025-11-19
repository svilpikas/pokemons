// ... existing code ...
import { Badge } from 'rsuite';
import styled from 'styled-components';

export const Container = styled.div`
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
`;

export const Title = styled.h1`
  text-transform: capitalize;
  margin: 0;
`;

export const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ImageSection = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f5f5;
  border-radius: 16px;
  padding: 20px;
`;

export const InfoSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const SectionTitle = styled.h3`
  margin-bottom: 10px;
  border-bottom: 2px solid #eee;
  padding-bottom: 5px;
`;

export const StatsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const StatRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const StatName = styled.span`
  text-transform: capitalize;
  font-weight: 500;
`;

export const StatBarContainer = styled.div`
  width: 60%;
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const StatValue = styled.span`
  min-width: 30px;
  text-align: right;
  font-weight: bold;
`;

export const TagContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const StyledAbilityBadge = styled(Badge)`
  padding: 8px 12px;
  font-size: 14px;
  text-transform: capitalize;
`;

export const BasicInfoContainer = styled.div`
  display: flex;
  gap: 20px;
`;

export const ErrorContainer = styled.div`
  text-align: center;
  margin-top: 50px;
`;
