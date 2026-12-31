import{R as t}from"./iframe-CuNSiuYt.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BZkq0ljo.js";import{R as l}from"./zIndexSlice-Cc7xggiV.js";import{C as x}from"./ComposedChart-CKKqLtIA.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-WeJVPU4w.js";import{L as a}from"./Line-BKzFi3ba.js";import{X as c}from"./XAxis-COz_3JiT.js";import{T as g}from"./Tooltip-R5mU7kcD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C9MEJZTJ.js";import"./get-DkFe6FfX.js";import"./Label-DC2hEzNi.js";import"./Text-DFWz2ifN.js";import"./ZIndexLayer-KUGrHpSc.js";import"./index-DpSgKF8g.js";import"./index-D1uoICac.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-uVLi2Now.js";import"./redux-toolkit.esm-YkPLmGyQ.js";import"./zoomAnimationRegistry-DNBrsMIi.js";import"./renderedTicksSlice-BrukPISm.js";import"./index-C3WnY3HV.js";import"./index-9PdHD_QD.js";import"./axisSelectors-BqyPZ_B5.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-982ujUMh.js";import"./tags-1ets24TJ.js";import"./Layer-AHpcJDok.js";import"./types-D_ggksNf.js";import"./getTicks-DywpXqrP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C_ZEtyMR.js";import"./index-0jC2nm-o.js";import"./fillDefinitions-CQ8G3OJb.js";import"./CartesianChart-MPXcqJ1y.js";import"./chartDataContext-ADO8M4Mx.js";import"./CategoricalChart-DSD3K0Mv.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CytFVv5c.js";import"./Rectangle-DE7_fkHa.js";import"./useAnimationId-CMqlFmYP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CTbaohPi.js";import"./tooltipContext-De-ZTvOT.js";import"./ErrorBarContext-B9SAivO4.js";import"./activeRowSelectors-DW820hYM.js";import"./activeStyles-DMv41OrZ.js";import"./SetGraphicalItem-DEFY0Z6Q.js";import"./getZIndexFromUnknown-BrjTbRBt.js";import"./useEffectiveDataKey-CzoCNsW1.js";import"./Curve-CyVOutF4.js";import"./step-Cu5HHFAw.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DFfRcxCR.js";import"./Dot-CJvph6ta.js";import"./Symbols-B6nhh0zp.js";import"./symbol-D8GUTbHh.js";import"./useIsDotOffScreen-BtXqGePo.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B16iIWTH.js";import"./Sector-DLfYXsgN.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
