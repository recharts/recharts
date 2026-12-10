import{R as r}from"./iframe-ldjPnwNq.js";import{R as c}from"./zIndexSlice-CWQVzUn_.js";import{C as d}from"./ComposedChart-Dx5BLwMM.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CdVatWpM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DW9HruWU.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DtO8tgaf.js";import"./index-Dh90MEeP.js";import"./index-CnU6H8kL.js";import"./RechartsWrapper-Ba7cQe77.js";import"./axisSelectors-CFI8MmCU.js";import"./polarAxisSelectors-i1qbfnA6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CxtBWinF.js";import"./index-wfjthjH1.js";import"./renderedTicksSlice-BSRKYl-a.js";import"./index-CBfr3y_q.js";import"./fillDefinitions-Dc0Kj2qs.js";import"./CartesianChart-C7vC4TdO.js";import"./chartDataContext-qoYZSvFz.js";import"./CategoricalChart-BvxC1sVT.js";import"./getRadiusAndStrokeWidthFromDot-K_SjO8Yk.js";import"./Layer-QFGgiNib.js";import"./dataEntryStyles-c-ww71Vp.js";import"./Label-D8LhKZx9.js";import"./Text-nxFVkRxN.js";import"./ZIndexLayer-BeBUciP3.js";import"./ActivePoints-DGhu5a-3.js";import"./Dot-j4MArDmQ.js";import"./types-BUFIA0AC.js";import"./activeStyles-DbcIcb2v.js";import"./useAnimationId-DYwXXcKC.js";import"./Symbols--cqTL8Yj.js";import"./symbol-CW74eO6a.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DhMgD5cS.js";import"./ActiveShapeUtils--FEi1-7u.js";import"./Curve-CgmxUmQT.js";import"./step-C7IFWB76.js";import"./useEffectiveDataKey-CVhXjqrT.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <ComposedChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={coordinateWithValueData}>
          <Area dataKey="y" isAnimationActive={false} label={renderLabel} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,mt as __namedExportsOrder,at as default};
