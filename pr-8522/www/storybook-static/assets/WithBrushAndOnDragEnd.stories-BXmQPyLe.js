import{R as t}from"./iframe-DRuz_5S9.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-dPMxxS1t.js";import{B as p}from"./BarChart-D7-abWLG.js";import{X as l}from"./XAxis-gFCKt50V.js";import{Y as h}from"./YAxis-BSAQobIq.js";import{B as x}from"./Brush-B1uiMmco.js";import{B as c}from"./Bar-DsVYIASA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-xDAHL3jj.js";import"./get-DleaNqK5.js";import"./redux-toolkit.esm-BkM-bOb2.js";import"./index-CxPkNwVz.js";import"./index-De1PvpIC.js";import"./RechartsWrapper-CvGkyvNe.js";import"./axisSelectors-Dt0NtEf0.js";import"./polarAxisSelectors-Bw8zJN1K.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BOEHTcbr.js";import"./index-CDtxZTSZ.js";import"./renderedTicksSlice-ChmoNzFm.js";import"./index-ctwz3gwJ.js";import"./fillDefinitions-CnuP0PEQ.js";import"./CartesianChart-D8N7E1XM.js";import"./chartDataContext-GsEvk2HS.js";import"./CategoricalChart-BlJx2F54.js";import"./CartesianAxis-CaZTr-Ro.js";import"./Layer-CYi9sFM7.js";import"./Text-C8yi2szj.js";import"./ZIndexLayer-Dt-YqAKY.js";import"./Label-kDaP_Pfl.js";import"./types-CajgEyaw.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-9h_1dXgi.js";import"./Rectangle-79MFZIfK.js";import"./useAnimationId-BeMjifZq.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BLcCV2LG.js";import"./tooltipContext--OsYqAZs.js";import"./ErrorBarContext-Br-96Tu7.js";import"./activeStyles-H_14sjyL.js";import"./SetGraphicalItem-BRB9m572.js";import"./getZIndexFromUnknown-g6sHLZ_X.js";import"./useEffectiveDataKey-B7tFCXf_.js";import"./useZoomAwareAnimation-CWRrR48j.js";import"./omit-BeG8KeYo.js";import"./isArguments-5U7K2sjB.js";import"./toFinite-C8RTRdg6.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
