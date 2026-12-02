import{R as r}from"./iframe-CWoGHxf8.js";import{R as c}from"./zIndexSlice-BQX3XsHd.js";import{C as d}from"./ComposedChart-xbwkQjsS.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DOlaS1LK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D8kwQDZ0.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DAvHi9Tt.js";import"./index-qq_kMHS9.js";import"./index-ls4pvsPr.js";import"./RechartsWrapper-CeBqwotp.js";import"./axisSelectors-BXC-MjEC.js";import"./polarAxisSelectors-DBTLOwpK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-4_dKfFtP.js";import"./index-Lu2Mpd1b.js";import"./index-ewOs-ZSe.js";import"./renderedTicksSlice-Dzr_8ptJ.js";import"./index-D93Ue2bV.js";import"./fillDefinitions-CHN_OuMN.js";import"./CartesianChart-CXI-ZOTq.js";import"./chartDataContext-BIx7qMNO.js";import"./CategoricalChart-f5ggZM58.js";import"./getRadiusAndStrokeWidthFromDot-Diqw9KbF.js";import"./Layer-DRjEr_2A.js";import"./dataEntryStyles-Dvcctz1G.js";import"./Label-Cg31yUBV.js";import"./Text-CJoMYxzc.js";import"./ZIndexLayer-ClJp8mwf.js";import"./ActivePoints-DXP4K5gT.js";import"./Dot-I0LW440a.js";import"./types-Cf-rVkLv.js";import"./activeStyles-BmJB1i1X.js";import"./useAnimationId-CdcjNWK2.js";import"./Symbols-CDcTmsbC.js";import"./symbol-BTK5Jv-4.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BarT5RdL.js";import"./ActiveShapeUtils-BqAgBTuq.js";import"./Curve-Bkx2dWkd.js";import"./step-C339qX4z.js";import"./useZoomAwareAnimation-mTujtTql.js";import"./useEffectiveDataKey-BOAKXZKE.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
}`,...(p=(a=t.parameters)==null?void 0:a.docs)==null?void 0:p.source}}};export{t as CustomizedLabel,pt as __namedExportsOrder,at as default};
