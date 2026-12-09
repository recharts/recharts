import{R as t}from"./iframe-Duadgy9c.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-YHdPWa9w.js";import{B as p}from"./BarChart-DY1qtAQQ.js";import{X as l}from"./XAxis-DmA6oJYl.js";import{Y as h}from"./YAxis-B26dJ3W0.js";import{B as x}from"./Brush-DxUJK9q_.js";import{B as c}from"./Bar-vQBl0EbK.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BSpXD4j9.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CkK4qGpA.js";import"./index-DsC9h8b6.js";import"./index-Jcz6kq28.js";import"./RechartsWrapper-CixAe_6G.js";import"./axisSelectors-DIbPO2e0.js";import"./polarAxisSelectors-BlToL2c4.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BDbIJgRO.js";import"./index-OFZZUq-6.js";import"./renderedTicksSlice-bNvKWVUW.js";import"./index-C3FiRBfF.js";import"./fillDefinitions-C6HgwBxT.js";import"./CartesianChart-Dt1f-FZ7.js";import"./chartDataContext-CCGeQZby.js";import"./CategoricalChart-D7ydXVNb.js";import"./CartesianAxis-BWGy6psR.js";import"./Layer-TtE_hWzj.js";import"./Text-B0bNrRmT.js";import"./ZIndexLayer-DY_BdW3X.js";import"./Label-DrrbQ9Xt.js";import"./types-kQh3k8Ci.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./dataEntryStyles-k1rJNBZr.js";import"./Rectangle-DSTj7zXg.js";import"./useAnimationId-CZ4aGbd6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DPbkBMae.js";import"./tooltipContext-Cl30_5G4.js";import"./ErrorBarContext-B6-Jun_Z.js";import"./activeStyles-CKyQssgK.js";import"./SetGraphicalItem-Buw32p1P.js";import"./getZIndexFromUnknown-Md601eU-.js";import"./useEffectiveDataKey-B-Wt_SqC.js";import"./omit-DTiYRn79.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
