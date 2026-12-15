import{R as t}from"./iframe-finb0C64.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-g17G9gGT.js";import{B as p}from"./BarChart-DlaB5NEj.js";import{X as l}from"./XAxis-DronaaAE.js";import{Y as h}from"./YAxis-BIThgNZf.js";import{B as x}from"./Brush-JYbLKENF.js";import{B as c}from"./Bar-CDrrDZO_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DFgp_Nap.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DoRbuGj5.js";import"./index-D_0tqc6R.js";import"./index-C2BLdOdB.js";import"./RechartsWrapper-D-QAm0pR.js";import"./axisSelectors-BVdAUqxt.js";import"./polarAxisSelectors-CJ1aCWbG.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Brh72gNC.js";import"./index-BFzfPe1c.js";import"./renderedTicksSlice-DVFbmNT3.js";import"./index-CaorkVnr.js";import"./fillDefinitions-oC3mF3oC.js";import"./CartesianChart-BrbHf0mO.js";import"./chartDataContext-CHaCW8cf.js";import"./CategoricalChart-CjY97ClO.js";import"./CartesianAxis-CGTJccLL.js";import"./tags-1ets24TJ.js";import"./Layer-BuLtd0us.js";import"./Text-JtqocICX.js";import"./ZIndexLayer-TM1Moemm.js";import"./Label-S0esl-eT.js";import"./types-WBVlN097.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-i3SYKKd5.js";import"./Rectangle-DITyQuEe.js";import"./useAnimationId-C6voHSk8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Dck-5eub.js";import"./tooltipContext-ADqVqmv4.js";import"./ErrorBarContext-D2s14gXi.js";import"./activeStyles-6mZIiDES.js";import"./SetGraphicalItem-Cvt9OnVn.js";import"./getZIndexFromUnknown-BgTz1aPG.js";import"./useEffectiveDataKey-BwK33_6N.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
