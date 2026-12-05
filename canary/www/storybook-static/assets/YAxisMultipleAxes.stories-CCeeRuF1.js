import{R as t}from"./iframe-C1pyCcch.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-VH3un6KO.js";import{R as l}from"./zIndexSlice-C1Rae6p_.js";import{C as x}from"./ComposedChart-hvl3RjCO.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BGFa7MO2.js";import{L as a}from"./Line-CHDuXIua.js";import{X as c}from"./XAxis-DbGKR5lJ.js";import{T as g}from"./Tooltip-Bm1-NHnF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B9BYL8n2.js";import"./get-cmkoey9f.js";import"./Label-D3sKffMs.js";import"./Text-DjKep7uN.js";import"./ZIndexLayer-6aXinCzo.js";import"./index-DdM3JE5G.js";import"./index-6DTGJq-f.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CJHjZ6_1.js";import"./redux-toolkit.esm-DTYrOhyA.js";import"./axisSelectors-DmJv5GRZ.js";import"./diverging-BgGxxXYf.js";import"./CartesianAxis-C6DwUoyV.js";import"./Layer-5cMTCIQJ.js";import"./types-DaZ4GUcu.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DSXOejuw.js";import"./index-ewBaUhQx.js";import"./index-Dv59JsV_.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-Db61tT9C.js";import"./index-mEALMvEY.js";import"./fillDefinitions-PVivm0Ye.js";import"./CartesianChart-D_dG8ovf.js";import"./chartDataContext-1Yfghd8A.js";import"./CategoricalChart-wnpAiOSE.js";import"./dataEntryStyles-D53-tWl_.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-AxZLOgkJ.js";import"./useAnimationId-DVsXdOj1.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CyGHN45S.js";import"./tooltipContext-DNjw-x5-.js";import"./ErrorBarContext-DOVXvIf5.js";import"./activeStyles-cmFRM3YF.js";import"./SetGraphicalItem-Bg0pJjJC.js";import"./getZIndexFromUnknown-C1Wgti-i.js";import"./useEffectiveDataKey-D04ka6FV.js";import"./useZoomAwareAnimation-CSft-vj7.js";import"./omit-dQA-ERYG.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BPQzf5Li.js";import"./Curve-CONY8P7G.js";import"./step-DabfiJD7.js";import"./path-BBMZd4YL.js";import"./ActivePoints-htw3t2Vk.js";import"./Dot-DUFuEupD.js";import"./Symbols-DRQa9dOI.js";import"./symbol-BqThsJOl.js";import"./getUniqPayload-R27AfW-j.js";import"./uniqBy-BRNjVREl.js";import"./iteratee-CCe2yW3b.js";import"./Cross-B1L628eA.js";import"./Sector-9t4dF78Z.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
