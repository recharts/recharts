import{R as t}from"./iframe-CGs80pCS.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DEyeiDMi.js";import{B as p}from"./BarChart-CItgoZSG.js";import{X as l}from"./XAxis-CSl9URwm.js";import{Y as h}from"./YAxis-CZaMvbP8.js";import{B as x}from"./Brush-DBTeTgSo.js";import{B as c}from"./Bar-DeJvWnXz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-swxVbM46.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CDjQbCRi.js";import"./index-BtDHKgZB.js";import"./index-CvRUdXvH.js";import"./RechartsWrapper-BIGuByqD.js";import"./axisSelectors-DJCFMj8s.js";import"./polarAxisSelectors-DKl4gruQ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BohpNmMC.js";import"./index-BuRYu_Fl.js";import"./index-BUv11hwR.js";import"./renderedTicksSlice-CTtSFtfd.js";import"./index-C0v2GYE6.js";import"./fillDefinitions-qROIicZH.js";import"./CartesianChart-rPxH_WTd.js";import"./chartDataContext-lb52kDsO.js";import"./CategoricalChart-B5XVdtyH.js";import"./CartesianAxis-42gomfHr.js";import"./Layer-DEw5ZKEv.js";import"./Text-CEUpqOog.js";import"./ZIndexLayer-DKL_NVIm.js";import"./Label-BpPoOZgK.js";import"./types-BH2OR6Ix.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-C7RTP3VC.js";import"./Rectangle-ZWu6rvSW.js";import"./useAnimationId-D-47MHs4.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Ck5sLF94.js";import"./tooltipContext-DHQQZQpW.js";import"./ErrorBarContext-9wKp8w6X.js";import"./activeStyles-DLwuS5s5.js";import"./SetGraphicalItem-DBc8ut8w.js";import"./getZIndexFromUnknown-JOcoqFge.js";import"./useEffectiveDataKey-BWsFaNIW.js";import"./useZoomAwareAnimation-Bt821auy.js";import"./omit-Cq9z6T0W.js";import"./isArguments-DtOz2lZU.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
