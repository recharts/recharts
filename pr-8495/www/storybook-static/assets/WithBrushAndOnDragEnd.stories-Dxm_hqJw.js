import{R as t}from"./iframe-DfLrRbC6.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DfzaucB6.js";import{B as p}from"./BarChart-LvpiFhBE.js";import{X as l}from"./XAxis-BQWzMOrM.js";import{Y as h}from"./YAxis-QfagbZl4.js";import{B as x}from"./Brush-DoFRA2kE.js";import{B as c}from"./Bar-v0qpyrZ1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C28Dij1e.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CPEnOpkr.js";import"./index-BaBFqHdY.js";import"./index-BiofaY3y.js";import"./RechartsWrapper-XJXasRbC.js";import"./axisSelectors-BWiGedLH.js";import"./polarAxisSelectors-CFeSFUUM.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BsGZqnRm.js";import"./index-B1nzFQ7s.js";import"./index-0Bc8dhXK.js";import"./renderedTicksSlice-CGGJjLUj.js";import"./index-B02fm4KZ.js";import"./fillDefinitions-CSdVM3up.js";import"./CartesianChart-DK-tcUlS.js";import"./chartDataContext-yLVUs2bk.js";import"./CategoricalChart-DVUOXdIR.js";import"./CartesianAxis-BAZT6z2n.js";import"./Layer-CF3Gn38g.js";import"./Text-BX7Aii3G.js";import"./ZIndexLayer-BwilxKxZ.js";import"./Label-Bpk2s3id.js";import"./types-DqbLoKLG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-BFeqIjQc.js";import"./Rectangle-aRGgLDXT.js";import"./useAnimationId-B2oCr5Qy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DaU8--Ze.js";import"./tooltipContext-DZa_JZP_.js";import"./ErrorBarContext-CCkw_6EW.js";import"./activeStyles-BVvUOYuU.js";import"./SetGraphicalItem-Bbh3b_3I.js";import"./getZIndexFromUnknown-CpoRU-1Y.js";import"./useEffectiveDataKey-DYs2_4b0.js";import"./useZoomAwareAnimation-CNxSXd8z.js";import"./omit-B1Il0o79.js";import"./isArguments-D_mRQkS-.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
