import{R as t}from"./iframe-CoXXScKc.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-Cd71rQ2A.js";import{B as p}from"./BarChart-FscmgJU7.js";import{X as l}from"./XAxis-CLkJDHB9.js";import{Y as h}from"./YAxis-C4TKE4J7.js";import{B as x}from"./Brush-Yk63BrSK.js";import{B as c}from"./Bar-Dpd_t1pH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-mMlTeIs7.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BjNPb5fh.js";import"./index-Dzpv6kHT.js";import"./index-JsvlmvwK.js";import"./RechartsWrapper-CIBBtM6I.js";import"./axisSelectors-JgWzIfOm.js";import"./polarAxisSelectors-Dr0YPOVb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DNH_Arg_.js";import"./index-BbsSzQf1.js";import"./renderedTicksSlice-oS_nNS2u.js";import"./index-hX3Sxj26.js";import"./fillDefinitions-D8leVp0s.js";import"./CartesianChart-B0YOR4N4.js";import"./chartDataContext-m1fYpPf4.js";import"./CategoricalChart-VaNJx4HI.js";import"./CartesianAxis-BFrzwQHZ.js";import"./tags-1ets24TJ.js";import"./Layer-BXlcqCGy.js";import"./Text-DMeQECjC.js";import"./ZIndexLayer-Cz0ImfHo.js";import"./Label-DuTJgyU1.js";import"./types-b4EMdgGg.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C8MRTf1u.js";import"./Rectangle-C6vJFr_F.js";import"./useAnimationId-DDcXu4E_.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-By8yW9od.js";import"./tooltipContext-B0mopAV0.js";import"./ErrorBarContext-DnIqINNa.js";import"./activeStyles-C__rs36w.js";import"./SetGraphicalItem-DDXzO4PZ.js";import"./getZIndexFromUnknown-DN1lOGF0.js";import"./useEffectiveDataKey-gc0Q2CfW.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,pt as __namedExportsOrder,st as default};
