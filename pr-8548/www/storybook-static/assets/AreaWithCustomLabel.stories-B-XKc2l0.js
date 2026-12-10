import{R as r}from"./iframe-CUqUbypN.js";import{R as c}from"./zIndexSlice-lC-_4PIL.js";import{C as d}from"./ComposedChart-BnnKnLw6.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-X1_nVSi-.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CuxzPoai.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CF3XCepy.js";import"./index-Be0ChJgE.js";import"./index-CakDLVN9.js";import"./RechartsWrapper-DbmU80Rr.js";import"./axisSelectors-C1s2Rc9T.js";import"./polarAxisSelectors-B640eVEr.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C1dbBySf.js";import"./index-BIIjk4Mw.js";import"./renderedTicksSlice-C_aymDY6.js";import"./index-E4o02hlo.js";import"./fillDefinitions-Je4cSJw2.js";import"./CartesianChart-Dxg8urf9.js";import"./chartDataContext-lgh5OIAI.js";import"./CategoricalChart-BWOx6MaM.js";import"./getRadiusAndStrokeWidthFromDot-KaApuN9v.js";import"./Layer-8rtJ-vac.js";import"./dataEntryStyles-EPaO6kc6.js";import"./Label-B1xfWxoz.js";import"./Text-cDvGv4tx.js";import"./ZIndexLayer-cTNMPcUz.js";import"./ActivePoints-tR5m9wfN.js";import"./Dot-DExCjN5E.js";import"./types-DJz07Q7u.js";import"./activeStyles-d8E7sJJH.js";import"./useAnimationId-OKdHl6Hy.js";import"./Symbols-B0jEdaU4.js";import"./symbol-CAG0Lum6.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DXjXqKG7.js";import"./ActiveShapeUtils-DVsqctSl.js";import"./Curve-Bf6uiowJ.js";import"./step-Dn_kUMju.js";import"./useEffectiveDataKey-DN_0lQoy.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
