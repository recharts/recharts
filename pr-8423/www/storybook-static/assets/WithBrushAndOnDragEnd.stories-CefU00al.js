import{R as t}from"./iframe-DhqV9gzv.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BhSFPFDD.js";import{B as p}from"./BarChart-DLX8P747.js";import{X as l}from"./XAxis-BpQGxk52.js";import{Y as h}from"./YAxis-D5_Akf7W.js";import{B as x}from"./Brush-D_4UH7xr.js";import{B as c}from"./Bar-C9mIWf6P.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-SRSzQmrH.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BMPwvYrK.js";import"./index-BzivVu23.js";import"./index-DMeoVQ7A.js";import"./RechartsWrapper-Cjz9HYn3.js";import"./axisSelectors-DzjEyhHy.js";import"./polarAxisSelectors-CVXMRb-7.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CeY19Axu.js";import"./index-KO7RjVC1.js";import"./index-BJWo88xO.js";import"./renderedTicksSlice-C0npLeuS.js";import"./index-4RSRugqe.js";import"./fillDefinitions-tGmg8hiY.js";import"./CartesianChart-0xIjC6fF.js";import"./chartDataContext-i2oHg9bg.js";import"./CategoricalChart--RpEgqDL.js";import"./CartesianAxis-ZNR-DmOJ.js";import"./Layer-DKYE9eq6.js";import"./Text-o_a5Yh88.js";import"./ZIndexLayer-Dsj6a1zr.js";import"./Label-vvPW8dR-.js";import"./types-BI-73Iye.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-QfBl_nmf.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bb-W63Uu.js";import"./useAnimationId-Lvr85IUX.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D_peyJwU.js";import"./tooltipContext-BPRJzu3-.js";import"./ErrorBarContext-BkfS7f99.js";import"./activeStyles-IP6YB37F.js";import"./SetGraphicalItem-B7S5-U1k.js";import"./getZIndexFromUnknown-C2Bp9njR.js";import"./useEffectiveDataKey-SNy5LTjQ.js";import"./useZoomAwareAnimation-CAKZnMwt.js";import"./omit-DLt2yq6K.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
  render: () => {
    const [dragIndexes, setDragIndexes] = React.useState<BrushStartEndIndex>({
      startIndex: 0,
      endIndex: dateWithValueData.length - 1
    });
    return (
      // Calc compensates for the text above the chart
      <div style={{
        width: '100%',
        height: 'calc(100% - 84px)'
      }}>
        <div>
          Start index:
          {dragIndexes.startIndex}
        </div>
        <div>
          End index:
          {dragIndexes.endIndex}
        </div>
        <ResponsiveContainer>
          <BarChart data={dateWithValueData}>
            <XAxis dataKey="value" />
            <YAxis />
            <Brush dataKey="name" height={30} onDragEnd={indexes => {
              setDragIndexes(indexes as BrushStartEndIndex);
            }} />
            <Bar dataKey="value" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ht as __namedExportsOrder,lt as default};
