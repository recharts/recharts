import{R as r}from"./iframe-BqD3Cz8S.js";import{R as c}from"./zIndexSlice-BT736LKD.js";import{C as d}from"./ComposedChart-BwLxXBsu.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DcXRX0zT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Mr45pHNS.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DO9D7BNY.js";import"./index-u2O-U2Xr.js";import"./index-B27iQVil.js";import"./RechartsWrapper-4xxS5bJ0.js";import"./axisSelectors-CmVkt0mI.js";import"./polarAxisSelectors-HVCoTB7z.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CypDg7ML.js";import"./index-B_bybSND.js";import"./renderedTicksSlice-DPWfFxKT.js";import"./index-CEGRpl4A.js";import"./fillDefinitions-7zB1LkLp.js";import"./CartesianChart-CC9aIdRz.js";import"./chartDataContext-lBal18WC.js";import"./CategoricalChart-2xeSgUqj.js";import"./getRadiusAndStrokeWidthFromDot-wuyH9rO8.js";import"./Layer-CKuN6Fus.js";import"./dataEntryStyles-yqrzoCmw.js";import"./Label-BAiFco2W.js";import"./Text-mt3nj6pY.js";import"./ZIndexLayer-UdrwQaYC.js";import"./ActivePoints-D6rLy6Bx.js";import"./Dot-D68BuMdz.js";import"./types-CsNTLv8Z.js";import"./activeStyles-D16icDjG.js";import"./useAnimationId-CYHLg0Ve.js";import"./Symbols-CPwe2z-R.js";import"./symbol-BTNMckjk.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BPmvVYBw.js";import"./ActiveShapeUtils-CiBDMWWe.js";import"./Curve-g_0_Zj04.js";import"./step-Ccjtrk_G.js";import"./useEffectiveDataKey-DNqSrBdt.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
