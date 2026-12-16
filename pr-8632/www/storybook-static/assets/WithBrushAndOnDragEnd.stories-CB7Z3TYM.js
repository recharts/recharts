import{R as t}from"./iframe-BkK7VNFN.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-wOt-9KH5.js";import{B as p}from"./BarChart-BatzA50W.js";import{X as l}from"./XAxis-CP0TVFOl.js";import{Y as h}from"./YAxis-CA9axApI.js";import{B as x}from"./Brush-BFbhN4_U.js";import{B as c}from"./Bar-DRmG006K.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-AOnWlzkJ.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-B0x_rJPO.js";import"./index-DIfSAXy0.js";import"./index-jNoJMVKX.js";import"./RechartsWrapper-CZYzHFUz.js";import"./axisSelectors-DJLlQ3FW.js";import"./polarAxisSelectors-D1VH0RZE.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CAZi-9kt.js";import"./index-DvFPSxck.js";import"./renderedTicksSlice-NeOQSCEn.js";import"./index-CS6ip2Ny.js";import"./fillDefinitions-pJ-Gmw4e.js";import"./CartesianChart-CClQ8-TR.js";import"./chartDataContext-Dtzd9Y17.js";import"./CategoricalChart-Cej6qlPe.js";import"./CartesianAxis-HTGn8DDp.js";import"./tags-1ets24TJ.js";import"./Layer-BK9u--09.js";import"./Text-DJffn9Uq.js";import"./ZIndexLayer-L9Bi0d3R.js";import"./Label-CBMUmlFh.js";import"./types-7XEwbhwH.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-iew-NvQs.js";import"./Rectangle-Dn2-XRdb.js";import"./useAnimationId-D4lxWMk0.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils--S4L1_8Y.js";import"./tooltipContext-DBY8vAbn.js";import"./ErrorBarContext-CViLC_nY.js";import"./activeStyles-DGj9PKED.js";import"./SetGraphicalItem-Qigq_cxU.js";import"./getZIndexFromUnknown-BvKBsNGV.js";import"./useEffectiveDataKey-C-WlaCmj.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(o=(i=e.parameters)==null?void 0:i.docs)==null?void 0:o.source}}};export{e as WithBrushAndOnDragEnd,st as __namedExportsOrder,mt as default};
