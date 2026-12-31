import{R as t}from"./iframe-BEdxeNR1.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DDBiKURv.js";import{B as p}from"./BarChart-D-40g3Y8.js";import{X as l}from"./XAxis-CMBJ_Rr0.js";import{Y as h}from"./YAxis-D8yzzd67.js";import{B as x}from"./Brush-SIP1wQ6q.js";import{B as c}from"./Bar-B0gvzUN2.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BrVt4X75.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-D5pCEbRs.js";import"./index-M06gAv5l.js";import"./index-DpFcUOED.js";import"./RechartsWrapper-DR57Yk_3.js";import"./axisSelectors-Ci9sTi73.js";import"./viewport-DqPyAe7s.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-oAbr_vBu.js";import"./index-SRuVGOI3.js";import"./renderedTicksSlice-BA0vKjuw.js";import"./index-DQdpgzOH.js";import"./fillDefinitions-CWfDHveR.js";import"./CartesianChart-BdEAOGBW.js";import"./chartDataContext-Ce7je4LC.js";import"./CategoricalChart-B2vMotsb.js";import"./CartesianAxis-CvYSAEkL.js";import"./tags-1ets24TJ.js";import"./Layer-D5dMoPtW.js";import"./Text-CySIQFSI.js";import"./ZIndexLayer-D5lpyzTQ.js";import"./Label-xLdHe4lB.js";import"./types-B8fVb1M9.js";import"./getTicks-B2b4qqIR.js";import"./zoomAnimationRegistry-D5UhrL8B.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-BQXc7sTh.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CIdvnNu_.js";import"./Rectangle-DI6nNUKp.js";import"./useAnimationId-DEI1ZO7S.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CyploL3g.js";import"./tooltipContext-DrJwaBAN.js";import"./ErrorBarContext-BSA4S9L7.js";import"./activeRowSelectors-CJC6RPIj.js";import"./activeStyles-D7tzppYN.js";import"./SetGraphicalItem-CIKMZn6-.js";import"./useEffectiveDataKey-Bg29oSM3.js";import"./combineBarPosition-V-kriWdL.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
