import{R as r}from"./iframe--DsuA8we.js";import{R as c}from"./zIndexSlice-DeolDbkW.js";import{C as d}from"./ComposedChart-BB8t0mTk.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-BlTp0BQg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DgPBpJdW.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DgHeTGfL.js";import"./index-boW6wX-Y.js";import"./index-79AMz95e.js";import"./RechartsWrapper-7T6Xpqqi.js";import"./axisSelectors-CimkkmBG.js";import"./polarAxisSelectors-DX3x5WXm.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-B6DmXYlu.js";import"./index-B7Vr9s4s.js";import"./index-BECvgV1W.js";import"./renderedTicksSlice-Dfv3guMu.js";import"./index-2k5LRUgi.js";import"./fillDefinitions-BchCuhew.js";import"./CartesianChart-BRBgJiGX.js";import"./chartDataContext-CKGo_OJS.js";import"./CategoricalChart-BbTzq1A3.js";import"./getRadiusAndStrokeWidthFromDot-bXBt6N62.js";import"./Layer-u2pcuxJ9.js";import"./dataEntryStyles-BKY6Vc7I.js";import"./Label-ec-Tk8zz.js";import"./Text-BGnsH_xF.js";import"./ZIndexLayer-BjJzFe0F.js";import"./ActivePoints-B2Zg8g0D.js";import"./Dot-DvF-Nqyf.js";import"./types-CF4tD60p.js";import"./activeStyles-qj3xyEPJ.js";import"./useAnimationId-DkDYWFs9.js";import"./Symbols-qlOYPnZ6.js";import"./symbol-BiEVTujK.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-BqREqaJc.js";import"./ActiveShapeUtils-CcAlL5K0.js";import"./Curve-BddwsN1z.js";import"./step-DIw5QiRL.js";import"./useZoomAwareAnimation-XiW9nHiI.js";import"./useEffectiveDataKey-Bgutl-q6.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},pt=["CustomizedLabel"];var m,a,p;t.parameters={...t.parameters,docs:{...(m=t.parameters)==null?void 0:m.docs,source:{originalSource:`{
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
