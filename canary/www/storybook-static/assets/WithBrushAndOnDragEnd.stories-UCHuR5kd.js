import{R as t}from"./iframe-eiwuS-G-.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-K8lktIyL.js";import{B as p}from"./BarChart-9e527fHg.js";import{X as l}from"./XAxis-COBp0ta6.js";import{Y as h}from"./YAxis-CS62Ub-o.js";import{B as x}from"./Brush-YYFzf2PI.js";import{B as c}from"./Bar-D5w7OI4k.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-wVhCKWfN.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-fvDXqqBA.js";import"./index-Dpg0ZOZM.js";import"./index-DHPzZhU4.js";import"./RechartsWrapper-CtOKEOJo.js";import"./axisSelectors-DNvo85Bi.js";import"./polarAxisSelectors-CeD5BhBM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-VDn1qscx.js";import"./index-D9cfwfgp.js";import"./renderedTicksSlice-DI5saaH-.js";import"./index-Ban1bYjp.js";import"./fillDefinitions-DmfJlNrY.js";import"./CartesianChart-DHFKT9fu.js";import"./chartDataContext-Z71RI9p3.js";import"./CategoricalChart-COQgXCrX.js";import"./CartesianAxis-Baknzsjc.js";import"./tags-1ets24TJ.js";import"./Layer-BJNg3O-f.js";import"./Text-DszJS5uA.js";import"./ZIndexLayer-B1R2P-kc.js";import"./Label-DE370Fx0.js";import"./types-CgxT86NL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DOdTyVM5.js";import"./Rectangle-Ch1UwM-V.js";import"./useAnimationId-DtrrQbeZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BV0geR-4.js";import"./tooltipContext-BrOFYcRh.js";import"./ErrorBarContext-BADiBCbY.js";import"./activeStyles-DWfgxWxH.js";import"./SetGraphicalItem-BQJTn6Ww.js";import"./getZIndexFromUnknown-BQKJ2Ggb.js";import"./useEffectiveDataKey-DWX8YxUr.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
