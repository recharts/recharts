import{R as t}from"./iframe-Bsiqf5L9.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BtFxdVVn.js";import{B as p}from"./BarChart-BNuv6v-_.js";import{X as l}from"./XAxis-BcndHFGD.js";import{Y as h}from"./YAxis-CDBDFCVT.js";import{B as x}from"./Brush-DL9rX9J0.js";import{B as c}from"./Bar-Bn9rs_0x.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-RiLnAocm.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Dw1QhBQ3.js";import"./index-Q9jHvu5G.js";import"./index-tuKCILw5.js";import"./RechartsWrapper-VTogq3Nj.js";import"./axisSelectors-CHOwGOcT.js";import"./polarAxisSelectors-mpL_KbA3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CzZoZ92C.js";import"./index-x54Nc6U7.js";import"./renderedTicksSlice-N2rXVHvr.js";import"./index-BEz1md2d.js";import"./fillDefinitions-CkkvUX9g.js";import"./CartesianChart-CbgVOqbr.js";import"./chartDataContext-0BvD4f3N.js";import"./CategoricalChart-DdHs2k1L.js";import"./CartesianAxis-DzyMJD6Y.js";import"./tags-1ets24TJ.js";import"./Layer-Dqt3Z0R9.js";import"./Text-jggmhcwn.js";import"./ZIndexLayer-DyICkgf2.js";import"./Label-B0UTO_3e.js";import"./types-DGxwMWLN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BCzacjsc.js";import"./Rectangle-butS_t2J.js";import"./useAnimationId-CauM5rrq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CkphYTFA.js";import"./tooltipContext-BMa8BuWj.js";import"./ErrorBarContext-DWG1ku8A.js";import"./activeStyles-Bmyi1TBi.js";import"./SetGraphicalItem-B2OES0_V.js";import"./getZIndexFromUnknown-BiBbK1aa.js";import"./useEffectiveDataKey-CkhX-iCr.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
