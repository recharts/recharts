import{R as r}from"./iframe-DQOAmXcU.js";import{R as c}from"./zIndexSlice-BHxdG0eD.js";import{C as d}from"./ComposedChart-CdDtI23-.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-yiuxA-Ys.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B36aOpjU.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DHi559Pz.js";import"./index-Bzs-kuJs.js";import"./index-DCeX_EH2.js";import"./RechartsWrapper-BEWF1752.js";import"./axisSelectors-BT-_KfjJ.js";import"./polarAxisSelectors-pHCjWMvw.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BRZIKywi.js";import"./index-Bn8UlDe2.js";import"./renderedTicksSlice-Nls2OtQr.js";import"./index-FMe3nULd.js";import"./fillDefinitions-CQt3Rc5G.js";import"./CartesianChart-0sc2YReA.js";import"./chartDataContext-CMgHhmbr.js";import"./CategoricalChart-BuZJy4dw.js";import"./getRadiusAndStrokeWidthFromDot-Bn6FzhqG.js";import"./Layer-BIWco3kD.js";import"./dataEntryStyles-CQC13_2Y.js";import"./Label-D0fHQ6cG.js";import"./Text-Bl7kUhCJ.js";import"./ZIndexLayer-Bdn-CnyY.js";import"./ActivePoints-C8I9oozQ.js";import"./Dot-B0H0K0ZE.js";import"./types-BOdBD7e1.js";import"./activeStyles-DLfxCB_O.js";import"./useAnimationId-D9ahEs-A.js";import"./Symbols-QNsmNUjk.js";import"./symbol-hvNUsktF.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DcgUhPHu.js";import"./ActiveShapeUtils-BFGOqC07.js";import"./Curve-DreFIyA4.js";import"./step-BjBnqLFZ.js";import"./useEffectiveDataKey-BOhWbaMf.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
