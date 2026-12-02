import{R as t}from"./iframe-DRblg1iq.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-1VNgfiIx.js";import{B as p}from"./BarChart-O-v-wFUe.js";import{X as l}from"./XAxis-BrIfy6z3.js";import{Y as h}from"./YAxis-BApvokkp.js";import{B as x}from"./Brush-ChCLStla.js";import{B as c}from"./Bar-zqIcoEMd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DCj3UfV-.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CRLyhcSY.js";import"./index-BCWrKW3W.js";import"./index-DOfVaLbQ.js";import"./RechartsWrapper-B1ZBzOhL.js";import"./axisSelectors-DgmEbWqt.js";import"./polarAxisSelectors-BCH5NvA_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DFIb94Z1.js";import"./index-CJI6eVS0.js";import"./index-BraNXv9q.js";import"./renderedTicksSlice-Ci9Zjg3I.js";import"./index-Vecg3C_w.js";import"./fillDefinitions-CmmWowCI.js";import"./CartesianChart-D5PuMxIp.js";import"./chartDataContext-Nmc8mrg7.js";import"./CategoricalChart-_beCaU-k.js";import"./CartesianAxis-DKZ4E9d3.js";import"./Layer-hCAerq6S.js";import"./Text-CpYgVWy9.js";import"./ZIndexLayer-BRBKqlBA.js";import"./Label-B-XJfpdf.js";import"./types-DrJEMYa8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-H1WlsWJJ.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle--5G_Tj_x.js";import"./useAnimationId-DEKjjded.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cysf2j8k.js";import"./tooltipContext-CfmNdl3Q.js";import"./ErrorBarContext-Bt_DPDrz.js";import"./activeStyles-uHrvxsXI.js";import"./SetGraphicalItem-hMzEW3Lo.js";import"./getZIndexFromUnknown-BSEisiDA.js";import"./useEffectiveDataKey-hFafcB5z.js";import"./useZoomAwareAnimation-DhCENCMO.js";import"./omit-BaCi9l76.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
