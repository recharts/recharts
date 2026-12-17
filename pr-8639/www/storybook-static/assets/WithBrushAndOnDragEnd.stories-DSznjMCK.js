import{R as t}from"./iframe-C0Dr-xeS.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-DqNjtlfM.js";import{B as p}from"./BarChart-ida8EEs_.js";import{X as l}from"./XAxis-BWFTQxv5.js";import{Y as h}from"./YAxis-BEvAG5VJ.js";import{B as x}from"./Brush-HY8IZS2l.js";import{B as c}from"./Bar-ByYMsFRZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DqIZ1f0u.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DFUwjESh.js";import"./index-fc1604rH.js";import"./index-DmeYf8Vd.js";import"./RechartsWrapper-DmjlGAzM.js";import"./axisSelectors-C9X2ruZL.js";import"./polarAxisSelectors-B2WgURzR.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Cdg9XRwq.js";import"./index-ClTbbk4v.js";import"./renderedTicksSlice-BxbyLhP9.js";import"./index-DcRNypYp.js";import"./fillDefinitions-BoKwb7nw.js";import"./CartesianChart-NOLWZRKn.js";import"./chartDataContext-BFhV8DRB.js";import"./CategoricalChart-D3UfhiRv.js";import"./CartesianAxis-BCScKCVS.js";import"./tags-1ets24TJ.js";import"./Layer-O9VdCETf.js";import"./Text-k9nZ9x4C.js";import"./ZIndexLayer-CMSpEAnv.js";import"./Label-hhWKUbC4.js";import"./types-CTl1KLFE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-qpseXkWd.js";import"./Rectangle-DFGDoQwA.js";import"./useAnimationId-DLmGEsoY.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-9uhqBnvM.js";import"./tooltipContext-Ca_F8IaI.js";import"./ErrorBarContext-FIweFnGH.js";import"./activeStyles-CMqSMsBr.js";import"./SetGraphicalItem--_gHuo-t.js";import"./getZIndexFromUnknown-DKCZzgYZ.js";import"./useEffectiveDataKey-KRLXfE67.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
