import{R as t}from"./iframe-DMakdxM6.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DeJ7FYpI.js";import{B as p}from"./BarChart-s0yw7bdn.js";import{X as l}from"./XAxis-DFsSEinm.js";import{Y as h}from"./YAxis-BwLFi944.js";import{B as x}from"./Brush-BgBOvGzR.js";import{B as c}from"./Bar-CUGvaukg.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BuhghYSj.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-CyUdSqiu.js";import"./index-BQRSkjZp.js";import"./index-D2qlnCo4.js";import"./RechartsWrapper-Q5H2VfGH.js";import"./axisSelectors-WENo5QRp.js";import"./polarAxisSelectors-B5SFTKLF.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BtrbAHDc.js";import"./index-B6sUmlMp.js";import"./index-BOWB3x8a.js";import"./renderedTicksSlice-ChPqYYEo.js";import"./index-h0lwOxU2.js";import"./fillDefinitions-CM3HltFv.js";import"./CartesianChart-D3X3ztKr.js";import"./chartDataContext-CKUis0wb.js";import"./CategoricalChart-CMDkm3bl.js";import"./CartesianAxis-DryXgfbf.js";import"./Layer-BJWww1dk.js";import"./Text-t0zdh4mb.js";import"./ZIndexLayer-BqYQk_Ku.js";import"./Label-ClCST0FP.js";import"./types-CgcVjWWX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-CEhvDXDn.js";import"./Rectangle-Dhls8Aqj.js";import"./useAnimationId-b11mOlDh.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Bo4Aw0tR.js";import"./tooltipContext-CKrshda3.js";import"./ErrorBarContext-CwXVfrT9.js";import"./activeStyles-Dxlfootc.js";import"./SetGraphicalItem-DjsQrZIo.js";import"./getZIndexFromUnknown-DXsUfmBI.js";import"./useEffectiveDataKey-ChzkFvqQ.js";import"./useZoomAwareAnimation-Bf1ZBEbX.js";import"./omit-Datvt3ZT.js";import"./isArguments-CWbf9ZD-.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
