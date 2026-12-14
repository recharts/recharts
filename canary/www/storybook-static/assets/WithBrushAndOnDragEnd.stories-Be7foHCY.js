import{R as t}from"./iframe-Cn0vt1m3.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DZycfDml.js";import{B as p}from"./BarChart-xiMDgbao.js";import{X as l}from"./XAxis-B5BiyGuM.js";import{Y as h}from"./YAxis-aXZHi1Pq.js";import{B as x}from"./Brush-oH1c7tbF.js";import{B as c}from"./Bar-CgwlG1ez.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-dUStidEe.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-COYrQXF9.js";import"./index-CusiHegt.js";import"./index-CeW_Gknz.js";import"./RechartsWrapper-gwNtRx_I.js";import"./axisSelectors-65H2gooO.js";import"./polarAxisSelectors-DYEDFUf0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BIDRZzDc.js";import"./index-GHTaOY3Z.js";import"./renderedTicksSlice-lTq10NaO.js";import"./index-Dp7ni2L9.js";import"./fillDefinitions-BEO1cjho.js";import"./CartesianChart-lCiuNe6I.js";import"./chartDataContext-Co5rFxFi.js";import"./CategoricalChart-ZBA_mHXT.js";import"./CartesianAxis-BxP4Xmaa.js";import"./tags-1ets24TJ.js";import"./Layer-BLuxwF41.js";import"./Text-5cqgW5Nx.js";import"./ZIndexLayer-KExQuciy.js";import"./Label-DERbsxdd.js";import"./types-DnHpXXGJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BOnsA8Kt.js";import"./Rectangle-XdFL1V4X.js";import"./useAnimationId-D30qqIiV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DuakjDBC.js";import"./tooltipContext-DniYG7Uo.js";import"./ErrorBarContext-CqUgqN4j.js";import"./activeStyles-BDo0woUc.js";import"./SetGraphicalItem-BIGswzdD.js";import"./getZIndexFromUnknown-qsJDQoaG.js";import"./useEffectiveDataKey-D2ejUlrr.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
