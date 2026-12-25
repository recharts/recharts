import{R as t}from"./iframe-E51vbfP9.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-SFaT65ei.js";import{B as p}from"./BarChart-BV7-6Cut.js";import{X as l}from"./XAxis-DbWRhFAp.js";import{Y as h}from"./YAxis-CNcIkmsw.js";import{B as x}from"./Brush-lyVuT4uv.js";import{B as c}from"./Bar-ChSZV881.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQxkV0sb.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CO9VV7At.js";import"./index-BrPAAOPQ.js";import"./index-DM_APMEu.js";import"./RechartsWrapper-D99ax1dw.js";import"./axisSelectors-yQwLODTD.js";import"./polarAxisSelectors-D6LkvJTn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-zgrNKHyc.js";import"./index-Cu9yjZyk.js";import"./renderedTicksSlice-D4ahpKKQ.js";import"./index-B2pcP4T0.js";import"./fillDefinitions-CiJR3PP1.js";import"./CartesianChart-TTkFGTNs.js";import"./chartDataContext-C66o1TCB.js";import"./CategoricalChart-DEXy6CGJ.js";import"./CartesianAxis-Bs791PAo.js";import"./tags-1ets24TJ.js";import"./Layer-BCO5JkR1.js";import"./Text-DpteAe9c.js";import"./ZIndexLayer-sMKCwdrO.js";import"./Label-BIxT4xW_.js";import"./types-yVMC-jHe.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DFDKGMyT.js";import"./Rectangle-DC4lgSC_.js";import"./useAnimationId-DRu2elF0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BAydyLRw.js";import"./tooltipContext-CWffNc-W.js";import"./ErrorBarContext-J3HgA2Gj.js";import"./activeStyles-7gEmYaeG.js";import"./SetGraphicalItem-CYf63JyF.js";import"./getZIndexFromUnknown-BAX_Reh-.js";import"./useEffectiveDataKey-DwaQ7jR4.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
