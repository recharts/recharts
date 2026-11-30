import{R as t}from"./iframe-CoitemY9.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-tSDLafkP.js";import{B as p}from"./BarChart-jrYLWM56.js";import{X as l}from"./XAxis-C9zQaaGH.js";import{Y as h}from"./YAxis-s-mqlIr3.js";import{B as x}from"./Brush-CT2Op5r-.js";import{B as c}from"./Bar-DlJn1U7K.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DIfTy_0H.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DZjEBF5g.js";import"./index-D9vgxtqy.js";import"./index-BoizFSs8.js";import"./RechartsWrapper-CUMuZT67.js";import"./axisSelectors-DvGeTgsS.js";import"./polarAxisSelectors-DgTVb8H8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DY8MEJ3W.js";import"./index-Cch4gJP6.js";import"./index-BW-0-kFC.js";import"./renderedTicksSlice-oXncjmTa.js";import"./index-CGidpMI0.js";import"./fillDefinitions-BAxmERRy.js";import"./CartesianChart-BAYM4uAm.js";import"./chartDataContext-B1wB3rCZ.js";import"./CategoricalChart-CKmtT13F.js";import"./CartesianAxis-BjDoh6Nd.js";import"./Layer-C7w6qAUm.js";import"./Text-gTFPdgLI.js";import"./ZIndexLayer-CpQbGgp4.js";import"./Label-CJbnRIeC.js";import"./types-DtNF1SDq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-Dl6sLzUC.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CTzMalmu.js";import"./useAnimationId-Dv-mOEbt.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Da7ss05M.js";import"./tooltipContext-iU-Bvnpo.js";import"./ErrorBarContext-BdqcvXes.js";import"./activeStyles-Bw-q77XM.js";import"./SetGraphicalItem-B3EieuKO.js";import"./getZIndexFromUnknown-BGnMy4Df.js";import"./useEffectiveDataKey-Cz7i30oV.js";import"./omit-By1BZon_.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,lt as __namedExportsOrder,pt as default};
