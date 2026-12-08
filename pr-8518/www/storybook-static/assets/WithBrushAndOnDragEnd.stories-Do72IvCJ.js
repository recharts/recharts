import{R as t}from"./iframe-xDBaokCP.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BrM1mO7F.js";import{B as p}from"./BarChart-BnPeqfO4.js";import{X as l}from"./XAxis-DIameJdd.js";import{Y as h}from"./YAxis-BtnD0pdr.js";import{B as x}from"./Brush-DM8vh-Cv.js";import{B as c}from"./Bar-CikLhQyH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-8__2qJ7N.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-BxZuSM33.js";import"./index-CSPAqILl.js";import"./index-lLFH5vYP.js";import"./RechartsWrapper-CFQwLCoz.js";import"./axisSelectors-DFwpXvWA.js";import"./polarAxisSelectors-y5vIoozE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Umeuj8ys.js";import"./index-DUsveqUC.js";import"./index-B_Drr7Vk.js";import"./renderedTicksSlice-B5Qmdeme.js";import"./index-JA2y0-tk.js";import"./fillDefinitions-BVY1iMGE.js";import"./CartesianChart-DzXrqEz9.js";import"./chartDataContext-CYrRpDaa.js";import"./CategoricalChart-DYCc_6a4.js";import"./CartesianAxis-CTzruFJP.js";import"./Layer-Dm7-BIr7.js";import"./Text-CBcnwdOV.js";import"./ZIndexLayer-Dp1AD7sx.js";import"./Label-BDkBpRjV.js";import"./types-CwYUXJcI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-BnI4doyJ.js";import"./Rectangle-Bui4CZIZ.js";import"./useAnimationId-CYcau3ig.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-ktgdE7WL.js";import"./tooltipContext-BnLTV9X2.js";import"./ErrorBarContext-83UWue5C.js";import"./activeStyles-D8FynWSc.js";import"./SetGraphicalItem-D_xU8PyW.js";import"./getZIndexFromUnknown-BbXs-2qS.js";import"./useEffectiveDataKey-DxiYPFkw.js";import"./useZoomAwareAnimation-C3uV5GXl.js";import"./omit-HN0tlbdO.js";import"./isArguments-Bym8ysrP.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
