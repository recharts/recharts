import{R as r}from"./iframe-QX-bQRsU.js";import{R as c}from"./zIndexSlice-DEGv2dDo.js";import{C as d}from"./ComposedChart-DFniAMXk.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C9VPvLjl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-uHapTr83.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CHCSlcbQ.js";import"./index-DsljJ1a8.js";import"./index-CHJp3GS-.js";import"./RechartsWrapper-BxThTVOI.js";import"./axisSelectors-CwCpZfMO.js";import"./polarAxisSelectors-nw-DU_r8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-XYgcbepz.js";import"./index-BlDslW80.js";import"./renderedTicksSlice-BgUDZIn1.js";import"./index-Cni-jCcN.js";import"./fillDefinitions-DB49e9J3.js";import"./CartesianChart-DYrwJXPl.js";import"./chartDataContext-GGEwBszj.js";import"./CategoricalChart-9il-ZWIq.js";import"./getMaxDotSize-B4pJYeks.js";import"./dataEntryStyles-CkLM9C4Q.js";import"./Label-6akp9AwF.js";import"./Text-3yCeb6WP.js";import"./ZIndexLayer-BLROuyEU.js";import"./Layer-PG0n9F4U.js";import"./ActivePoints-ptprUIK7.js";import"./Dot-BhsrTl53.js";import"./types-B4tkb_c1.js";import"./Symbols-Bt0W_aga.js";import"./symbol-CDa_0UUA.js";import"./path-BBMZd4YL.js";import"./activeStyles-CLOKCw78.js";import"./useAnimationId-D9GnBv9l.js";import"./SetGraphicalItem-CXoqBTFe.js";import"./ActiveShapeUtils-CDIa3G6s.js";import"./Curve-PtRZAwqi.js";import"./step-BfYUg_Ub.js";import"./useEffectiveDataKey-CVP1cgNe.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
