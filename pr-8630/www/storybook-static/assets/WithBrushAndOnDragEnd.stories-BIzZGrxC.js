import{R as t}from"./iframe-1e11vV5p.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-rFvo2E1D.js";import{B as p}from"./BarChart-CLtbIYxL.js";import{X as l}from"./XAxis-CkgvADIq.js";import{Y as h}from"./YAxis-xkatJP-4.js";import{B as x}from"./Brush-C-qv916A.js";import{B as c}from"./Bar-BYJbZQIU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DI_R2EkP.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DEUH5P5M.js";import"./index-DNu5yY4L.js";import"./index-BYhYZVEo.js";import"./RechartsWrapper-5jzDtKuj.js";import"./axisSelectors-DDN7KbDW.js";import"./polarAxisSelectors-ii9KxPFT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C0DASCQo.js";import"./index-1wzRIb0H.js";import"./renderedTicksSlice-BPP43T8m.js";import"./index-C2kbPmuE.js";import"./fillDefinitions-Blt02Q5D.js";import"./CartesianChart-9NFy5oYC.js";import"./chartDataContext-_YAR3VwK.js";import"./CategoricalChart-CkjIT04H.js";import"./CartesianAxis-CD2QUa3X.js";import"./tags-1ets24TJ.js";import"./Layer-BuT6GNDu.js";import"./Text-EI2abP9K.js";import"./ZIndexLayer-B4AtOBlt.js";import"./Label-GtNzAOhP.js";import"./types-C8rFaOri.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Co2BEJkW.js";import"./Rectangle-KhVNXcDJ.js";import"./useAnimationId-BM3_wscp.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-1mHfaY4z.js";import"./tooltipContext-D6_sylnZ.js";import"./ErrorBarContext-D43sYYVK.js";import"./activeStyles-DTkgPncn.js";import"./SetGraphicalItem-DAv6DhE2.js";import"./getZIndexFromUnknown-DOWdGEA3.js";import"./useEffectiveDataKey-DDOGJ3QC.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
