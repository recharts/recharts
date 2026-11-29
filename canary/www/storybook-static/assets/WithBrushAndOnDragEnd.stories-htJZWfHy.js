import{R as t}from"./iframe-bB0cDTBL.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DqbCFDXz.js";import{B as p}from"./BarChart-MbyYt0NA.js";import{X as l}from"./XAxis-Dl1ifIq_.js";import{Y as h}from"./YAxis-CsyQIgoD.js";import{B as x}from"./Brush-DbLvm-lQ.js";import{B as c}from"./Bar-CvQ0W3QT.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DoG-0kKT.js";import"./get-CjriyByo.js";import"./redux-toolkit.esm-DhncJqI1.js";import"./index-CHO8p4-G.js";import"./index-CWtCAmdX.js";import"./RechartsWrapper-DKF0IyS0.js";import"./axisSelectors-DAJSnSeY.js";import"./polarAxisSelectors-C2Grm3A1.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DuzC7WEz.js";import"./index-B2eoqpMC.js";import"./index-D8txxe3A.js";import"./renderedTicksSlice-BECU31Wn.js";import"./index-BPvqFQtx.js";import"./fillDefinitions-DmEKbtFd.js";import"./CartesianChart-EQ03atCx.js";import"./chartDataContext-v2ZKgwDn.js";import"./CategoricalChart-BPcSteSz.js";import"./CartesianAxis-VLF3XgcJ.js";import"./Layer-DcmsiV0T.js";import"./Text-VDNWFpGD.js";import"./ZIndexLayer-vJw3oKKK.js";import"./Label-CxyjnMJs.js";import"./types-2sSXk3IX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./dataEntryStyles-B5TcromY.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BOwWkuzP.js";import"./useAnimationId-ByOqcYdd.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BlQiRRa5.js";import"./tooltipContext-BspzrQPp.js";import"./ErrorBarContext-hRXcl-UW.js";import"./activeStyles-DTgxlq63.js";import"./SetGraphicalItem-D8saqWML.js";import"./getZIndexFromUnknown-Cta2j164.js";import"./useEffectiveDataKey-B4n_7t5x.js";import"./omit-Bv8QKRw2.js";import"./isArguments-yB-y1yaH.js";const pt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},lt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
