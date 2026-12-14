import{R as r}from"./iframe-Bsiqf5L9.js";import{R as c}from"./zIndexSlice-BtFxdVVn.js";import{C as d}from"./ComposedChart-CJhLyP6r.js";import{c as l}from"./Coordinate-geWwP0Ct.js";import{A as h}from"./Area-Ctx0NDWI.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-RiLnAocm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dw1QhBQ3.js";import"./index-Q9jHvu5G.js";import"./index-tuKCILw5.js";import"./RechartsWrapper-VTogq3Nj.js";import"./axisSelectors-CHOwGOcT.js";import"./polarAxisSelectors-mpL_KbA3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CzZoZ92C.js";import"./index-x54Nc6U7.js";import"./renderedTicksSlice-N2rXVHvr.js";import"./index-BEz1md2d.js";import"./fillDefinitions-CkkvUX9g.js";import"./CartesianChart-CbgVOqbr.js";import"./chartDataContext-0BvD4f3N.js";import"./CategoricalChart-DdHs2k1L.js";import"./getRadiusAndStrokeWidthFromDot-C6E7KdT4.js";import"./Layer-Dqt3Z0R9.js";import"./dataEntryStyles-BCzacjsc.js";import"./Label-B0UTO_3e.js";import"./Text-jggmhcwn.js";import"./ZIndexLayer-DyICkgf2.js";import"./ActivePoints-CMhoDKzc.js";import"./Dot-CKNUsqIP.js";import"./types-DGxwMWLN.js";import"./activeStyles-Bmyi1TBi.js";import"./useAnimationId-CauM5rrq.js";import"./Symbols-CKsZkyti.js";import"./symbol-DAiPaYKw.js";import"./path-BBMZd4YL.js";import"./SetGraphicalItem-B2OES0_V.js";import"./ActiveShapeUtils-CkphYTFA.js";import"./Curve-CIh_YzAe.js";import"./step-BjEBKYKl.js";import"./useEffectiveDataKey-CkhX-iCr.js";const at={title:"Examples/cartesian/Area/Customised Label"},[u,i]=[600,300],f=s=>{const{index:n,x:e,y:o}=s;return r.createElement("text",{key:n,x:e,y:o,className:"customized-label"},`${e}, ${o}`)},t={render:()=>r.createElement(c,{width:"100%",height:i},r.createElement(d,{width:u,height:i,margin:{top:20,right:20,bottom:20,left:20},data:l},r.createElement(h,{dataKey:"y",isAnimationActive:!1,label:f})))},mt=["CustomizedLabel"];var a,m,p;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
