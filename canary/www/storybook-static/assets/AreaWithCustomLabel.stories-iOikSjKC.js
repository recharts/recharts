import{R as r}from"./iframe-VuE8PTxv.js";import{R as c}from"./zIndexSlice-CcAx_CG2.js";import{C as d}from"./ComposedChart-DIeE3kpO.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-VIuxGGMZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B8MXme8e.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DQ6Ih-fJ.js";import"./index-CZAhXS4y.js";import"./index-BU_4eY9o.js";import"./RechartsWrapper-D6l1ngMW.js";import"./axisSelectors-CfyGzjgE.js";import"./polarAxisSelectors-CWkE3Phc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BYO39o2F.js";import"./index-B1ztML1I.js";import"./renderedTicksSlice-DCvrPM6K.js";import"./index-CQ-DRfUd.js";import"./fillDefinitions-BqsD6cQx.js";import"./CartesianChart-CMUasS6m.js";import"./chartDataContext-53xseStf.js";import"./CategoricalChart-Dgiwh1FF.js";import"./getRadiusAndStrokeWidthFromDot-v6mtIxAa.js";import"./Layer-CewIE0jt.js";import"./dataEntryStyles-BH9jFh2c.js";import"./Label-CHRzII4X.js";import"./Text-BbBT9jXS.js";import"./ZIndexLayer-DF7KUTj6.js";import"./ActivePoints-shYCu0rI.js";import"./Dot-B-5Q68Wh.js";import"./types-CPvQ9oYQ.js";import"./activeStyles-Bh0UHTrQ.js";import"./useAnimationId-92hFpGkc.js";import"./Symbols-BfWhd83n.js";import"./symbol-Da8oCdry.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-7kUUHQQF.js";import"./ActiveShapeUtils-S8vzR-Ey.js";import"./Curve-DHEcBeoB.js";import"./step-C187Epdu.js";import"./useEffectiveDataKey-DBEZLmpn.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
