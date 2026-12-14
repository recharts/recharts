import{R as r}from"./iframe-beYmAKVB.js";import{R as c}from"./zIndexSlice-DWZJGoYD.js";import{C as d}from"./ComposedChart-DwyEU4N7.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CturOtBg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ckr_OiI_.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dg3H_zvd.js";import"./index-DQRa0Pm9.js";import"./index-9gm3ekDv.js";import"./RechartsWrapper-BeGUQGqw.js";import"./axisSelectors-BqA0wG_j.js";import"./polarAxisSelectors-Dh5V9DUQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BX8BS_Ks.js";import"./index-52P0W9nk.js";import"./renderedTicksSlice-C5ZCQr63.js";import"./index-o0g-BDEH.js";import"./fillDefinitions-CLllpUjY.js";import"./CartesianChart-DYlnZ2u0.js";import"./chartDataContext-BMZLJnb2.js";import"./CategoricalChart-BqHwAD4v.js";import"./getRadiusAndStrokeWidthFromDot-C6C8Etcv.js";import"./Layer-D0v9KyCV.js";import"./dataEntryStyles-DduirTVo.js";import"./Label-yOCy1oGJ.js";import"./Text-oLtMopmd.js";import"./ZIndexLayer-rDT9BLxy.js";import"./ActivePoints-CD7a8Yp8.js";import"./Dot-XYpOGxBi.js";import"./types-mog1rw8M.js";import"./activeStyles-D5UiDrLI.js";import"./useAnimationId-MHZfR9lR.js";import"./Symbols-CaVUkoWc.js";import"./symbol-BB771C5H.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-D8YlIZgn.js";import"./ActiveShapeUtils-DppmQHeY.js";import"./Curve-BYQQ9NpI.js";import"./step-Dkbmhpbi.js";import"./useEffectiveDataKey-BVeLpo_A.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
