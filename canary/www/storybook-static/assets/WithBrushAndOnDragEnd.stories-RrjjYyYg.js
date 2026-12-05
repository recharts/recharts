import{R as t}from"./iframe-Bzy1R4Mh.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-C4QPC27d.js";import{B as p}from"./BarChart-B-YPE3EX.js";import{X as l}from"./XAxis-BXDQCwlg.js";import{Y as h}from"./YAxis-CpMHbikW.js";import{B as x}from"./Brush-D8G1Yhvy.js";import{B as c}from"./Bar-CrQ7nV_v.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DOpdEupb.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DEiypeKc.js";import"./index-CHYKbdsd.js";import"./index-DmsG4qNt.js";import"./RechartsWrapper-CbUFGcji.js";import"./axisSelectors-DG2-qV7n.js";import"./polarAxisSelectors-CV12QELh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3o20Fs7.js";import"./index-DFOT62MM.js";import"./index-WDYe1ndX.js";import"./renderedTicksSlice-BLrW7pAj.js";import"./index-CUOTM-ni.js";import"./fillDefinitions-CHIurma4.js";import"./CartesianChart-C2EVcsr3.js";import"./chartDataContext-BK_ClWNx.js";import"./CategoricalChart-Bxy3FbCY.js";import"./CartesianAxis-CoBcgkgU.js";import"./Layer-BpmlSBDD.js";import"./Text-BMTq53UQ.js";import"./ZIndexLayer-wz74Nf0i.js";import"./Label-kKpb4Fte.js";import"./types-W-9cEL2s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./dataEntryStyles-CtrsEq_1.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Bk4SPnGN.js";import"./useAnimationId-DPO7VrZV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BtJkpRZv.js";import"./tooltipContext-Dcr5p3av.js";import"./ErrorBarContext-Ceegd3QO.js";import"./activeStyles-DrXJZYoa.js";import"./SetGraphicalItem-ccTuiv5e.js";import"./getZIndexFromUnknown-DuVwP8LG.js";import"./useEffectiveDataKey-BkgpALG7.js";import"./useZoomAwareAnimation-BpxSHT1o.js";import"./omit-DUtDjiIG.js";import"./isArguments-D_mRQkS-.js";const lt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},ht=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
