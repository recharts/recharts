import{R as t}from"./iframe-C6c2jB4L.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-U_qp_yDM.js";import{R as l}from"./zIndexSlice-Drbx3gdw.js";import{C as x}from"./ComposedChart-B6sj2API.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DPSeHHXE.js";import{L as a}from"./Line-Dpv2sP-6.js";import{X as c}from"./XAxis-BV5skYy-.js";import{T as g}from"./Tooltip-DIfnJUoF.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DCJT5tWV.js";import"./get-DleaNqK5.js";import"./Label-DOo6hl5R.js";import"./Text-BLN3vRfk.js";import"./ZIndexLayer-Bnuxg1fH.js";import"./index-BuVqOJyZ.js";import"./index-BtI3Y_pd.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cvkhr-wI.js";import"./redux-toolkit.esm-B3JShQKA.js";import"./axisSelectors-CLHnrIg0.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DBHkuRjx.js";import"./Layer-CvvpFbTz.js";import"./types-CHsuTjVX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CnqHBqft.js";import"./index-C5bCkZjo.js";import"./index-B_K7h5Kd.js";import"./RechartsWrapper-Dm2VbmvO.js";import"./index-C_JL4zJl.js";import"./fillDefinitions-BxT4sisq.js";import"./CartesianChart-DiZB4bf9.js";import"./chartDataContext-BmiG-PGw.js";import"./CategoricalChart-ksm0bf4F.js";import"./dataEntryStyles-DdYHwsXU.js";import"./Rectangle-Br_LKn-m.js";import"./useAnimationId-De3l1H8l.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-ZUFfzXWw.js";import"./tooltipContext-BZeHx-ro.js";import"./ErrorBarContext-CJvT4p0C.js";import"./activeStyles-BaZfMbLL.js";import"./SetGraphicalItem-CC1HnwJq.js";import"./getZIndexFromUnknown-no7Oc-Fn.js";import"./useEffectiveDataKey-L4bOWji7.js";import"./useZoomAwareAnimation-QrclTCEk.js";import"./omit-NveHu9oo.js";import"./isArguments-DQZNnUO9.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-C5TaQXZi.js";import"./Curve-DxVaUYo0.js";import"./step-wcU5vJvd.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Db8dxwWk.js";import"./Dot-DWs2hkRh.js";import"./Symbols-d4YsiNiM.js";import"./symbol-BxX0emZa.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-69oujqBf.js";import"./Sector-CpE-eb4E.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
