import{R as t}from"./iframe-BwShuw20.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BvuAkcAv.js";import{R as l}from"./zIndexSlice-BIYFiB11.js";import{C as x}from"./ComposedChart-DctdBaKI.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BDRDobGf.js";import{L as a}from"./Line-Czkq689C.js";import{X as c}from"./XAxis-zWnc6Vqf.js";import{T as g}from"./Tooltip-Dsfn-zMa.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cm6dCf_d.js";import"./get-CjriyByo.js";import"./Label-Cq6qNYYz.js";import"./Text-D1RjNneD.js";import"./ZIndexLayer-v3tQm00q.js";import"./index-C3o_lukT.js";import"./index-BvRixKHy.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DmGthGiF.js";import"./redux-toolkit.esm-CT1E7Gjm.js";import"./axisSelectors-CTzdDjJP.js";import"./diverging-BF8-0AZn.js";import"./CartesianAxis-DTIcoepO.js";import"./Layer-Fe7oNeRj.js";import"./types-Dap9mHlR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BAqwjAN7.js";import"./index-CKS_tTX8.js";import"./index-DIbCPd2d.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-De91PBa7.js";import"./index-CTV7WVM-.js";import"./fillDefinitions-Dzzh0JlE.js";import"./CartesianChart-No_w-Dj3.js";import"./chartDataContext-CHzdxGy7.js";import"./CategoricalChart-D6aI9DHt.js";import"./dataEntryStyles-B-cDaBOv.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CzFA25s5.js";import"./useAnimationId-B_KTNZ4P.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-LV-vO659.js";import"./tooltipContext-U1gnh80x.js";import"./ErrorBarContext-K5qwuqtL.js";import"./activeStyles-Uo921qYA.js";import"./SetGraphicalItem-CWN0qG-m.js";import"./getZIndexFromUnknown-0CGJVKoV.js";import"./useEffectiveDataKey-PrpSV3WP.js";import"./omit-Dz2ndMLI.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BJC_0rev.js";import"./Curve-DJoSeQx-.js";import"./step-BA-a8aX3.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Brr0LXnn.js";import"./Dot-zv4uP2VO.js";import"./Symbols-BBhsO_aU.js";import"./symbol-XftDno71.js";import"./getUniqPayload-CWlwwxRP.js";import"./uniqBy-jy32M42H.js";import"./iteratee-D8lpTG2i.js";import"./Cross-5Npxn7Pq.js";import"./Sector-5kf4DKmA.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
