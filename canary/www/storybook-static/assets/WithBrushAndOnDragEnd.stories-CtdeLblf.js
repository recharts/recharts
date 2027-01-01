import{R as t}from"./iframe-CzRqf1VG.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-dm2tYaTO.js";import{B as p}from"./BarChart-CRmuhvSY.js";import{X as l}from"./XAxis-BqdG6Bkk.js";import{Y as h}from"./YAxis-BTvRRjyM.js";import{B as x}from"./Brush-DNc3gOd6.js";import{B as c}from"./Bar-Bvo6l4pL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D24ogZDc.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-CcU1rvlY.js";import"./index-CATk9euX.js";import"./index-G97c_3XR.js";import"./RechartsWrapper-h-0P6gFS.js";import"./axisSelectors-C-0n85Li.js";import"./viewport-fiTXw5ds.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BVWQRdM2.js";import"./index-CfbmfIQm.js";import"./renderedTicksSlice-C0irHMiY.js";import"./index-aa8QseeC.js";import"./fillDefinitions-BHTBhBkJ.js";import"./CartesianChart-DmifJm7b.js";import"./chartDataContext-BSYWW9RP.js";import"./CategoricalChart-1mDvBA9Y.js";import"./CartesianAxis-BLSGureN.js";import"./tags-1ets24TJ.js";import"./Layer-D8nKJeCI.js";import"./Text-BO1E4dF1.js";import"./ZIndexLayer-DhLhucrU.js";import"./Label-JEg1r5ST.js";import"./types-BDhzc4gc.js";import"./getTicks-B8JcWAiP.js";import"./zoomAnimationRegistry-Dbtlsz0S.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getZIndexFromUnknown-DWUa1NQH.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-8pdNPTLb.js";import"./Rectangle-4h1G0n0L.js";import"./useAnimationId-CCMTw3EL.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CV6ow5jK.js";import"./tooltipContext--_dlY-Mn.js";import"./ErrorBarContext-Cmq8WBOF.js";import"./activeRowSelectors-a-7qPVkC.js";import"./activeStyles-DI5P6US1.js";import"./SetGraphicalItem-diJxBfLt.js";import"./useEffectiveDataKey-DQ_1PJF9.js";import"./combineBarPosition-DQK8AzA4.js";const xt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,m]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:d=>{m(d)}}),t.createElement(c,{dataKey:"value"}))))}},ct=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
