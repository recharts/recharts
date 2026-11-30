import{R as t}from"./iframe-DoROXIXx.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-q-kZjCBf.js";import{R as l}from"./zIndexSlice-BP_gxJOx.js";import{C as x}from"./ComposedChart-Bq7kMOS5.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Dd9gEYVw.js";import{L as a}from"./Line-D7R0-x_E.js";import{X as c}from"./XAxis-CdVdpEdL.js";import{T as g}from"./Tooltip--JWwNwyo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DGcba4qr.js";import"./get-CjriyByo.js";import"./Label-CldlRwo7.js";import"./Text-BIpRCIm5.js";import"./ZIndexLayer-DgTk67hs.js";import"./index-BTNO8gk8.js";import"./index-Bu4WBGRu.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C4FUVKK1.js";import"./redux-toolkit.esm-DHNvJERx.js";import"./axisSelectors-DkbeLPdZ.js";import"./diverging-DKJpozv3.js";import"./CartesianAxis-CnYRF-J6.js";import"./Layer-BVyU9cb_.js";import"./types-CDhf5U7l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BKcA_P6p.js";import"./index-VIt6nInu.js";import"./index-Ce121vtb.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BwwzyfEx.js";import"./index-CSfjm2De.js";import"./fillDefinitions-CrVPA36G.js";import"./CartesianChart-UAgkO2vp.js";import"./chartDataContext-BW8Oc8wP.js";import"./CategoricalChart-CgT39luD.js";import"./dataEntryStyles-9w3HkX6f.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dtx1fVcW.js";import"./useAnimationId-Bp_z6wRU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CyGQ2dGK.js";import"./tooltipContext-CmMYEye-.js";import"./ErrorBarContext-BHckWg0Y.js";import"./activeStyles-CaTZrFFz.js";import"./SetGraphicalItem-tyRUubND.js";import"./getZIndexFromUnknown-BmdlmLEK.js";import"./useEffectiveDataKey-DkDMWThU.js";import"./omit-D18Ix-4B.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-3xDmy8Wt.js";import"./Curve-BmPPgmZp.js";import"./step-C8eXdG5O.js";import"./path-BBMZd4YL.js";import"./ActivePoints-JTT_Za08.js";import"./Dot-DsSTHLGr.js";import"./Symbols-dUUZnnJk.js";import"./symbol-I064bRNq.js";import"./getUniqPayload-Dxdex00k.js";import"./uniqBy-BxGvyvC9.js";import"./iteratee-CYQSpZTN.js";import"./Cross-C41xvhD6.js";import"./Sector-BfpoMdBw.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
