import{R as t}from"./iframe-C0yMigBV.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BO7ZVEXd.js";import{B as p}from"./BarChart-Ooy84iK0.js";import{X as l}from"./XAxis-CczYDDd8.js";import{Y as h}from"./YAxis-DUmta7Kh.js";import{B as x}from"./Brush-TWE-OyUy.js";import{B as c}from"./Bar-DakSOJ8i.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D4VeuPgh.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-Do4wcydz.js";import"./index-DTaNFiwk.js";import"./index-CgWxPj94.js";import"./RechartsWrapper-lGGQadOF.js";import"./axisSelectors-CBiY5ctr.js";import"./viewport-DB1Tj4fT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-M3agsHYe.js";import"./index-DI1q2dHk.js";import"./renderedTicksSlice-C09GZOB8.js";import"./index-YAw5rp_r.js";import"./fillDefinitions-Cfdk8hZA.js";import"./CartesianChart-Cl5-dCYf.js";import"./chartDataContext-D72iHyQ2.js";import"./CategoricalChart-hvHgX9df.js";import"./CartesianAxis-a0qjUF0R.js";import"./tags-1ets24TJ.js";import"./Layer-NczUQ-fz.js";import"./Text-CGYokell.js";import"./ZIndexLayer-CTbw6zL7.js";import"./Label-Dzw2Fp7O.js";import"./types-DIk0F3-3.js";import"./getTicks-C-NR4bmf.js";import"./zoomAnimationRegistry-DWglq-U1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-Bg3ozSIA.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-G2dOB9i7.js";import"./Rectangle-wo31XGi0.js";import"./useAnimationId-IrRleIZK.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Cbg910Wn.js";import"./tooltipContext-CuPmiURw.js";import"./ErrorBarContext-DdPjB6-U.js";import"./activeRowSelectors-DoVknjMh.js";import"./activeStyles-SmXfNkIc.js";import"./SetGraphicalItem-Cii6pC0U.js";import"./useEffectiveDataKey-C_DxsYVK.js";import"./combineBarPosition-B4ICTXGM.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,ct as __namedExportsOrder,xt as default};
