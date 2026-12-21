import{R as r}from"./iframe-onB1np7J.js";import{R as c}from"./zIndexSlice-5Gas_rI7.js";import{C as d}from"./ComposedChart-eZTnVsyF.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-C3OoJsSD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DPuRLb2Q.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-IW2FJQ1j.js";import"./index-BC5TVvnJ.js";import"./index-Cgudwudw.js";import"./RechartsWrapper-DyLMcEh3.js";import"./axisSelectors-BmXKXKG_.js";import"./polarAxisSelectors-xGnkqyer.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-B1g8FNOV.js";import"./index-DK7-Y6bH.js";import"./renderedTicksSlice-DgWCjD8S.js";import"./index-BRABWzEp.js";import"./fillDefinitions-BxM3uN7u.js";import"./CartesianChart-DFSswSdA.js";import"./chartDataContext-DaJC_VaS.js";import"./CategoricalChart-BdRHBa4I.js";import"./getMaxDotSize-BWTuErRR.js";import"./dataEntryStyles-BONXU8AP.js";import"./Label-Cfnk2W3H.js";import"./Text-Bq8E0Pil.js";import"./ZIndexLayer-C4AfchXU.js";import"./Layer-CUsu_2j9.js";import"./ActivePoints-C9Deswt3.js";import"./Dot-BO3VEWdU.js";import"./types-BRTHR7SU.js";import"./Symbols-B9nB6fAR.js";import"./symbol-D8MdEfaS.js";import"./path-BBMZd4YL.js";import"./activeStyles-WHgACugh.js";import"./useAnimationId-BIRH074a.js";import"./SetGraphicalItem-BEelELEg.js";import"./ActiveShapeUtils-CASSF5Ub.js";import"./Curve-C2mc5coF.js";import"./step-Ca_rmgF4.js";import"./useEffectiveDataKey-Dbce5Dam.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
