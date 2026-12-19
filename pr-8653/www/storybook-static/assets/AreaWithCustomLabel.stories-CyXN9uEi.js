import{R as r}from"./iframe-CmdtfSxF.js";import{R as c}from"./zIndexSlice-B7nHmp7F.js";import{C as d}from"./ComposedChart-CUhOkXfk.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-MCa-Utv7.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CbVLJ7KW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BMxSG3Ts.js";import"./index-BTuufi2k.js";import"./index-CjZI12ez.js";import"./RechartsWrapper-uIybAb9_.js";import"./axisSelectors-BGnrHXj8.js";import"./polarAxisSelectors-BizYIE1U.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-QAii66GR.js";import"./index-yLyu8Mwj.js";import"./renderedTicksSlice-et7gj3Ru.js";import"./index-iXW-eopO.js";import"./fillDefinitions-DLm6Myd-.js";import"./CartesianChart-BkCZBlbt.js";import"./chartDataContext-BB7Y6Hc5.js";import"./CategoricalChart-BGgzeeeF.js";import"./useIsDotOffScreen-DvenGfEQ.js";import"./dataEntryStyles-BNB4xCN7.js";import"./Label-C46cvg88.js";import"./Text-BSHjffKa.js";import"./ZIndexLayer-D3G_kSRO.js";import"./Layer-hm_j8yyZ.js";import"./ActivePoints-CFs7WLyc.js";import"./Dot-AT3lv_mL.js";import"./types-DcX7e7d_.js";import"./Symbols-D_6myWQq.js";import"./symbol-DeNbmQ_x.js";import"./path-BBMZd4YL.js";import"./activeStyles-BBG0u_JV.js";import"./useAnimationId-BIcXngWo.js";import"./SetGraphicalItem-Mvv1sWG6.js";import"./ActiveShapeUtils-BJAdjzYj.js";import"./Curve-I5BLWehe.js";import"./step-DRAzM98N.js";import"./useEffectiveDataKey-BjnRQnnF.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
