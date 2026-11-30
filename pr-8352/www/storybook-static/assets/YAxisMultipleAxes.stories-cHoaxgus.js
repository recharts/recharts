import{R as t}from"./iframe-B4yh2FVs.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Cp2tf7lh.js";import{R as l}from"./zIndexSlice-DPAduVPK.js";import{C as x}from"./ComposedChart-DJe9V403.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BZRahjW6.js";import{L as a}from"./Line-r_Ls25Tr.js";import{X as c}from"./XAxis-DHrzZyZA.js";import{T as g}from"./Tooltip-BKKDs-nm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUFt5jwo.js";import"./get-CjriyByo.js";import"./Label-BXmCYCHN.js";import"./Text-BIIgAYof.js";import"./ZIndexLayer-CSyJzwDR.js";import"./index-Cju0Bgk5.js";import"./index-CTDQp-o3.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Vc_o3rPc.js";import"./redux-toolkit.esm-C8j-R-QU.js";import"./axisSelectors-D1v0TlAL.js";import"./diverging-CbNldee1.js";import"./CartesianAxis-CEqW0X3z.js";import"./Layer-B4HJyDhX.js";import"./types-DN-y5iUS.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ByQNEs7U.js";import"./index-D0qX2dpI.js";import"./index-zz9ICnW3.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DAZ0AKJC.js";import"./index-WAeiQzN4.js";import"./fillDefinitions-DKzCkUjs.js";import"./CartesianChart-DJw9V3Z_.js";import"./chartDataContext-CnnCxC6r.js";import"./CategoricalChart-CK-fUtCL.js";import"./dataEntryStyles-Ct8xIiWc.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CukBIVH0.js";import"./useAnimationId-DERU0F1l.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Baoqfb9F.js";import"./tooltipContext-u0j5MiaL.js";import"./ErrorBarContext-PoHEGpB4.js";import"./activeStyles-DU539XNG.js";import"./SetGraphicalItem-DxF7v8_o.js";import"./getZIndexFromUnknown-XGZzAaIL.js";import"./useEffectiveDataKey-CjPbl6iy.js";import"./omit-DNLZbbjd.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-2bpdQjDD.js";import"./Curve-DS008VMl.js";import"./step-BPg95oj7.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CFh2V9aS.js";import"./Dot-C4vc7wkh.js";import"./Symbols-CZjAFS7h.js";import"./symbol-CEcHBDzR.js";import"./getUniqPayload-Dpyhhe72.js";import"./uniqBy-63pQvn3y.js";import"./iteratee-ByEXbTZm.js";import"./Cross-CwxTurXb.js";import"./Sector-DZnPd296.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
