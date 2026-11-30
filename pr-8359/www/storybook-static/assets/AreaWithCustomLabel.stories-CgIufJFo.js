import{R as r}from"./iframe-BQp9AnkL.js";import{R as c}from"./zIndexSlice-D9wrM57n.js";import{C as d}from"./ComposedChart-CXmf4V0T.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BaLnyKJu.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-fP7-2mji.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-Cn35XGNh.js";import"./index-ubZTHwgm.js";import"./index-bFkhS2nS.js";import"./RechartsWrapper-1jly2IcK.js";import"./axisSelectors-1gXggY_X.js";import"./polarAxisSelectors-T84K88Va.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-ydjON069.js";import"./index-ZFQ6GX62.js";import"./index-C6Q9mS4C.js";import"./renderedTicksSlice-HTJnYnNE.js";import"./index-BiKaegDd.js";import"./fillDefinitions-I5u7OrRY.js";import"./CartesianChart-0nrbAMn1.js";import"./chartDataContext-u1zejJMd.js";import"./CategoricalChart-BLmneoUF.js";import"./getRadiusAndStrokeWidthFromDot-Bjxq3hxO.js";import"./Layer-B_KOLTQx.js";import"./dataEntryStyles-nxBiU6Af.js";import"./Label-oOM1mTcp.js";import"./Text-CAKUvfmy.js";import"./ZIndexLayer-jhG-fbGs.js";import"./ActivePoints-yAday5S7.js";import"./Dot-C_Cpc8Y-.js";import"./types-HXvmeqY9.js";import"./activeStyles-BaH7o0-P.js";import"./useAnimationId-CJe5RVzJ.js";import"./Symbols-2CTdILp9.js";import"./symbol-Dh55Irfr.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-DR6MrOz4.js";import"./ActiveShapeUtils-Dfv9rwr2.js";import"./Curve-7NGs_5Ch.js";import"./step-DAGsje_C.js";import"./useZoomAwareAnimation-CafkW3ix.js";import"./useEffectiveDataKey-qqgjgFc2.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
