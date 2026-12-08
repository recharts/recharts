import{R as t}from"./iframe-DuznBmXJ.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-B-VWaANw.js";import{B as p}from"./BarChart-O3vRHnZ3.js";import{X as l}from"./XAxis-B4EWql2F.js";import{Y as h}from"./YAxis-CelIgwHj.js";import{B as x}from"./Brush-acxFjdyU.js";import{B as c}from"./Bar-BUeAdL3n.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-68bRFYiJ.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-DhVK2rcn.js";import"./index-DE5G51e7.js";import"./index-CFs1FYJA.js";import"./RechartsWrapper-C3GwGo3I.js";import"./axisSelectors-budk_OOT.js";import"./polarAxisSelectors-DsN9xP2F.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bt6_Dju8.js";import"./index-4KvPY20m.js";import"./index-DCq1LPDV.js";import"./renderedTicksSlice-DjS0P7KU.js";import"./index-CAhOL3hk.js";import"./fillDefinitions-O6icsZAM.js";import"./CartesianChart-DuHmtPqk.js";import"./chartDataContext-D6VqC7vo.js";import"./CategoricalChart-DdlgMLPk.js";import"./CartesianAxis-DPUPk0N8.js";import"./Layer-CzUgFq5Z.js";import"./Text-6KLHsc08.js";import"./ZIndexLayer-C5glvk57.js";import"./Label-ReAE7ceX.js";import"./types-DFQDuy-C.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-DuJMscG2.js";import"./Rectangle-BCD9hKLu.js";import"./useAnimationId-BTUCrktk.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DuHfxl2_.js";import"./tooltipContext-CHHR9OvI.js";import"./ErrorBarContext-u4EHRW61.js";import"./activeStyles-Dn_EGORr.js";import"./SetGraphicalItem-CB9WC7S7.js";import"./getZIndexFromUnknown-Bp0TMCO3.js";import"./useEffectiveDataKey-CRNkNcSV.js";import"./useZoomAwareAnimation-Cu7w789F.js";import"./omit-FrzhTfSG.js";import"./isArguments-DjVbbG0R.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
