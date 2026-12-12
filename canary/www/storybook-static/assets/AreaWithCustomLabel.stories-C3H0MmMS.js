import{R as r}from"./iframe-BXcSzLAx.js";import{R as c}from"./zIndexSlice-KMNx82eO.js";import{C as d}from"./ComposedChart-iw1IMdZY.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-DoFea-B2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CIWc_sqg.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-3FCYqWZV.js";import"./index-DtqvAoe0.js";import"./index-CFRSLR7B.js";import"./RechartsWrapper-CMhpovKc.js";import"./axisSelectors-CxZrvSMu.js";import"./polarAxisSelectors-iIYYUGIV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D9_QSRIS.js";import"./index-M4MO1_k2.js";import"./renderedTicksSlice-CitusNkc.js";import"./index-CuvqjH0y.js";import"./fillDefinitions-u0M9in2P.js";import"./CartesianChart-CpTwbQXX.js";import"./chartDataContext-BgsfNlWQ.js";import"./CategoricalChart-BWjB8xj2.js";import"./getRadiusAndStrokeWidthFromDot-KtMlclUp.js";import"./Layer-FnykxLRU.js";import"./dataEntryStyles-CwJNzHGc.js";import"./Label-47J30V5t.js";import"./Text-BnxBw_RV.js";import"./ZIndexLayer-DdFQjJNs.js";import"./ActivePoints-CS_Dj85s.js";import"./Dot-lrlteoaH.js";import"./types-vhLeJWxK.js";import"./activeStyles-DNpcMQ7V.js";import"./useAnimationId-DbBbv8xg.js";import"./Symbols-mrTZezqZ.js";import"./symbol-BDAaJlsq.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-HrlZfT0o.js";import"./ActiveShapeUtils-DqR354C0.js";import"./Curve-CZ840USS.js";import"./step-CjClHh35.js";import"./useEffectiveDataKey-C8Z73Jpj.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
