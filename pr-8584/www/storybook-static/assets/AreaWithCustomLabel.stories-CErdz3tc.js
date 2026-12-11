import{R as r}from"./iframe-uwDW6NoI.js";import{R as c}from"./zIndexSlice-DoAMPkgv.js";import{C as d}from"./ComposedChart-nEJLS21v.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-CSk2Ck9r.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-ulGqHn6N.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-k-1BBv53.js";import"./index-No_Qmxcw.js";import"./index-BW1VW1HC.js";import"./RechartsWrapper-BbgbFK98.js";import"./axisSelectors-CU7xrWSf.js";import"./polarAxisSelectors-Cc5TwOFZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BYiNC_lx.js";import"./index-BR6sEV9u.js";import"./renderedTicksSlice-Bygg8jKB.js";import"./index-vM6wvTgt.js";import"./fillDefinitions-Bp1tktpD.js";import"./CartesianChart-CDpKUAYw.js";import"./chartDataContext-BJavY9tC.js";import"./CategoricalChart-BiIeYl5a.js";import"./getRadiusAndStrokeWidthFromDot-Cp_RiBbj.js";import"./Layer-BjEcGSh2.js";import"./dataEntryStyles-tXAuLrNF.js";import"./Label-BB6Z9AnJ.js";import"./Text-D8iqXnIf.js";import"./ZIndexLayer-C3saCtSp.js";import"./ActivePoints-B5xS_w82.js";import"./Dot-Dd96e_K-.js";import"./types-BN6Q_LNh.js";import"./activeStyles-DYE_jiaq.js";import"./useAnimationId-CRu7IZLI.js";import"./Symbols-mVWgwi2D.js";import"./symbol-CE_Ir_IW.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-LUugLiDy.js";import"./ActiveShapeUtils-CsgE729s.js";import"./Curve-hLUXsxoG.js";import"./step-DZ-x1eB9.js";import"./useEffectiveDataKey-ClOkgdKX.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
