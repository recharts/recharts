import{R as t}from"./iframe-BWxgDquU.js";import{d as n}from"./Time-CZh6Vidc.js";import{R as s}from"./zIndexSlice-D65TrB-z.js";import{B as p}from"./BarChart-CI5IF5_v.js";import{X as l}from"./XAxis-CkOPUB0r.js";import{Y as h}from"./YAxis-Dm3JKWpr.js";import{B as x}from"./Brush-ClQy6gje.js";import{B as c}from"./Bar-DiV6GnVr.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D1yE002U.js";import"./get-DkFe6FfX.js";import"./redux-toolkit.esm-DVYwXG4g.js";import"./index-DSv_Hznu.js";import"./index-CygqkNHA.js";import"./RechartsWrapper-CZe1xViF.js";import"./axisSelectors-C2zUtcIw.js";import"./polarAxisSelectors-CLqmoOE_.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-nQLRJi3q.js";import"./index-CTMPsocT.js";import"./renderedTicksSlice-BNw9uIed.js";import"./index-BJ9LTEem.js";import"./fillDefinitions-CydY9E-J.js";import"./CartesianChart-CnynPRWJ.js";import"./chartDataContext-r2uX4kMT.js";import"./CategoricalChart-fz0JSKQc.js";import"./CartesianAxis-DdU_C8_e.js";import"./tags-1ets24TJ.js";import"./Layer-DRCBnH0c.js";import"./Text-D-gBizvA.js";import"./ZIndexLayer-CclaEQAp.js";import"./Label-DTaBbQws.js";import"./types-Brg_LDb3.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Co_VzMGe.js";import"./Rectangle-DRRqgAHY.js";import"./useAnimationId-CVFmVX72.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DHV33kPA.js";import"./tooltipContext-By1MCXHB.js";import"./ErrorBarContext-8m__dB4S.js";import"./activeStyles-H1-HBSo5.js";import"./SetGraphicalItem-tE-reWPp.js";import"./getZIndexFromUnknown-BhDiBEW5.js";import"./useEffectiveDataKey-CeBJcU-3.js";const mt={title:"Examples/cartesian/Bar/With Brush and onDragEnd"},e={render:()=>{const[r,d]=t.useState({startIndex:0,endIndex:n.length-1});return t.createElement("div",{style:{width:"100%",height:"calc(100% - 84px)"}},t.createElement("div",null,"Start index:",r.startIndex),t.createElement("div",null,"End index:",r.endIndex),t.createElement(s,null,t.createElement(p,{data:n},t.createElement(l,{dataKey:"value"}),t.createElement(h,null),t.createElement(x,{dataKey:"name",height:30,onDragEnd:m=>{d(m)}}),t.createElement(c,{dataKey:"value"}))))}},st=["WithBrushAndOnDragEnd"];var a,i,o;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
