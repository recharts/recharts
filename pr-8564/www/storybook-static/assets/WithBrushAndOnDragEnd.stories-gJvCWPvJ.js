import{R as t}from"./iframe-D40O-wjr.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-BhUcgJ6J.js";import{B as p}from"./BarChart-D9z08gNR.js";import{X as l}from"./XAxis-DLuchv_V.js";import{Y as h}from"./YAxis-CQHihiq2.js";import{B as x}from"./Brush-BtRSi_Zw.js";import{B as c}from"./Bar-CiCFSyng.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXgBZ3CW.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-BkF9H2FT.js";import"./index-Curkt-lX.js";import"./index-C9d8XSTY.js";import"./RechartsWrapper-BrfIaSOD.js";import"./axisSelectors-DlGrGC91.js";import"./polarAxisSelectors-B2oj8AA0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C6BliaPd.js";import"./index-3HBkT2WV.js";import"./renderedTicksSlice-CG-tNfIN.js";import"./index-C21tSE_O.js";import"./fillDefinitions-DVDd3l2T.js";import"./CartesianChart-rLdqA2vX.js";import"./chartDataContext-BKJG-f9w.js";import"./CategoricalChart-dO4V8qkQ.js";import"./CartesianAxis-DLyx57xM.js";import"./tags-1ets24TJ.js";import"./Layer-B1jguOSM.js";import"./Text-QPI2lbTJ.js";import"./ZIndexLayer-Dj1imSSw.js";import"./Label-DvSJ1MAe.js";import"./types-D4l3rQ64.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cyd_n6j_.js";import"./Rectangle-CMLpG_bl.js";import"./useAnimationId-Bry2zIu8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Jw_aQvyV.js";import"./tooltipContext-C5O6HK2E.js";import"./ErrorBarContext-Bo_UitSA.js";import"./activeStyles-CDAyN_jb.js";import"./SetGraphicalItem-Ca2afske.js";import"./getZIndexFromUnknown-BUh2t3fy.js";import"./useEffectiveDataKey-Bty1FuBK.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
