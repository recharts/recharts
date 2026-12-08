import{R as t}from"./iframe-BcqZsjTO.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-cfroTAuE.js";import{B as p}from"./BarChart-krMdsLOx.js";import{X as l}from"./XAxis-CfGiz9fC.js";import{Y as h}from"./YAxis-Dfaz2yO2.js";import{B as x}from"./Brush-D7JF7ThY.js";import{B as c}from"./Bar-YcCeuFUH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B-IXJGFr.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-B7ZfOxFW.js";import"./index-CFKVC7gg.js";import"./index-BI5DIn_8.js";import"./RechartsWrapper-CkNHsYL7.js";import"./axisSelectors-C-lTngRB.js";import"./polarAxisSelectors-CE7B_XEZ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-C5qpdJFK.js";import"./index-B8x3kL28.js";import"./index-CH8RyzoC.js";import"./renderedTicksSlice-DL_K6Uft.js";import"./index-JFXGPfFk.js";import"./fillDefinitions-suK_LkZt.js";import"./CartesianChart-5hrkxVEv.js";import"./chartDataContext-D2dV_-Oi.js";import"./CategoricalChart-D37XK35U.js";import"./CartesianAxis-Dx_CoslD.js";import"./Layer-BKsGy2av.js";import"./Text-BbhTjt4c.js";import"./ZIndexLayer-r_BkmvU_.js";import"./Label-DbcpUAKv.js";import"./types-CfXFSA-T.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./dataEntryStyles-DOOr7Nl7.js";import"./Rectangle-AxBKUkVJ.js";import"./useAnimationId-5bcN8E98.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DCWezKZ0.js";import"./tooltipContext-D23czj1R.js";import"./ErrorBarContext-ru-3GiyE.js";import"./activeStyles-C5sRR6Wp.js";import"./SetGraphicalItem-DjSitlxm.js";import"./getZIndexFromUnknown-CgdZn05R.js";import"./useEffectiveDataKey-C_0nSbll.js";import"./useZoomAwareAnimation-BW0rilc7.js";import"./omit-akJo8cD9.js";import"./isArguments-CdIeqfol.js";const st={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},pt=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
