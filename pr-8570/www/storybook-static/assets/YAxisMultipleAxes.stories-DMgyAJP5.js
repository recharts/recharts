import{R as t}from"./iframe-DTXXVZs5.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DMMkOgu2.js";import{R as l}from"./zIndexSlice-DtenBKRE.js";import{C as x}from"./ComposedChart-DVGkh-R-.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-NPJIExw2.js";import{L as a}from"./Line-DM0XoKW0.js";import{X as c}from"./XAxis-BPNFWFdg.js";import{T as g}from"./Tooltip-ZzRQlm--.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_wNRds0.js";import"./get-DkFe6FfX.js";import"./Label-BRgEE09r.js";import"./Text-BTHZrmRO.js";import"./ZIndexLayer-gdXZQ3uN.js";import"./index-CnnZDVMD.js";import"./index-DGXyp3r_.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BQT7u7iR.js";import"./redux-toolkit.esm-nYxJWCKn.js";import"./axisSelectors-HTthLoVv.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CemvWmIW.js";import"./tags-1ets24TJ.js";import"./Layer-DYVSIZ4I.js";import"./types-aWZjAJD2.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C0NYYfic.js";import"./index-BbJ3KrNw.js";import"./index-CJo8P_Ps.js";import"./RechartsWrapper-D-oC1LKe.js";import"./index-Dvk_R3V3.js";import"./fillDefinitions-CAYQbN16.js";import"./CartesianChart-5mNcY8p9.js";import"./chartDataContext-DRnnwpaG.js";import"./CategoricalChart-CCz_6zXM.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CgBOyT8U.js";import"./Rectangle-BIEpiE-5.js";import"./useAnimationId-BusTovL3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DMDHIkz1.js";import"./tooltipContext-YkyHWY2L.js";import"./ErrorBarContext-CzC3QpmA.js";import"./activeStyles-v0sRiY2B.js";import"./SetGraphicalItem-xbbilDpp.js";import"./getZIndexFromUnknown-CBZyjraL.js";import"./useEffectiveDataKey-Cxw6D_sg.js";import"./getRadiusAndStrokeWidthFromDot-DaElFqY3.js";import"./Curve-B92eeAJp.js";import"./step-a5WkizbO.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D6CAMZKW.js";import"./Dot-DrmPf7UF.js";import"./Symbols-B2FsKvdS.js";import"./symbol-C5tqcwJH.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BoZsrUb3.js";import"./Sector-VYjTD95R.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
