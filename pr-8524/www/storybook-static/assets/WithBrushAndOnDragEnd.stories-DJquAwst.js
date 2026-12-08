import{R as t}from"./iframe-ieYBWTn6.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-pqhXpRLi.js";import{B as p}from"./BarChart-CxsKofHQ.js";import{X as l}from"./XAxis-DDZAAiAX.js";import{Y as h}from"./YAxis-JC0oKklN.js";import{B as x}from"./Brush-iKGebVjl.js";import{B as c}from"./Bar-B0tNdRF_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCmnxFMc.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-CHCdqMSX.js";import"./index-A8M7zU8Q.js";import"./index-ByBvgXaf.js";import"./RechartsWrapper-DbX1ILWm.js";import"./axisSelectors-8_m_deUC.js";import"./polarAxisSelectors-DutgliCu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DEYZTl1e.js";import"./index-CboyX24T.js";import"./renderedTicksSlice-CXsOVUZ5.js";import"./index-hiAskVMN.js";import"./fillDefinitions-B0Rbvc-a.js";import"./CartesianChart-DPlMYqeS.js";import"./chartDataContext-6dY60kkl.js";import"./CategoricalChart-D_oCqT60.js";import"./CartesianAxis-CFOhqtP9.js";import"./Layer-D314bt9I.js";import"./Text-CpKDO70S.js";import"./ZIndexLayer-DIeNs9T1.js";import"./Label-CaXWeTAD.js";import"./types-BbIMOpzU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./dataEntryStyles-Dx0xFJWQ.js";import"./Rectangle-DLdCQozY.js";import"./useAnimationId-StBRDMOK.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DLAsND50.js";import"./tooltipContext-DYM1d8Qk.js";import"./ErrorBarContext-Cd0fniwX.js";import"./activeStyles-CT3cOusV.js";import"./SetGraphicalItem-CEn_gzGV.js";import"./getZIndexFromUnknown-x4TiKE-l.js";import"./useEffectiveDataKey-B9nV70rL.js";import"./useZoomAwareAnimation-CePj-01b.js";import"./omit-1Szeojq0.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
