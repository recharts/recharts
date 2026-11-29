import{R as r}from"./iframe-BKzJYq-W.js";import{R as c}from"./zIndexSlice-Bo2HlutJ.js";import{C as d}from"./ComposedChart-CRxZ08KA.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Dyv0bjXN.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BIMyMRju.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-yiTYEzfK.js";import"./index-D7HQxCHJ.js";import"./index-C7W1XrGO.js";import"./RechartsWrapper-BoOoUR1N.js";import"./axisSelectors-x0CyuCal.js";import"./polarAxisSelectors-7yx9JnvI.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DNmHDIPB.js";import"./index-5_1aJCaG.js";import"./index-By8azwus.js";import"./renderedTicksSlice-Csxlh0gh.js";import"./index-Dh4j0vFA.js";import"./fillDefinitions-DqvVngQI.js";import"./CartesianChart-DMI0DzFd.js";import"./chartDataContext-N59Z5MLt.js";import"./CategoricalChart-DrhCS5wr.js";import"./getRadiusAndStrokeWidthFromDot-Cj3SnPsy.js";import"./Layer-BNqmXayE.js";import"./dataEntryStyles-DmU12emx.js";import"./Label-p7DKmrZY.js";import"./Text-CoT8R03C.js";import"./ZIndexLayer-Coegzvj5.js";import"./ActivePoints-BQbBwss1.js";import"./Dot-vEdTa1kF.js";import"./types-XdbnUFTu.js";import"./activeStyles-CPucStiH.js";import"./useAnimationId-a5POhm6p.js";import"./Symbols-CMYGifwq.js";import"./symbol-BXQMNO4w.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-m30VPtuY.js";import"./ActiveShapeUtils-GEJkyR7D.js";import"./Curve-Bwe5Djvl.js";import"./step-BvoKZ1li.js";import"./useEffectiveDataKey-Dt60_L_z.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
