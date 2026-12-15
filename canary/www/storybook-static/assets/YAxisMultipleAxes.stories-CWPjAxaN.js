import{R as t}from"./iframe-DaBEbw1_.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Dn_2ZDVk.js";import{R as l}from"./zIndexSlice-bzVwIklu.js";import{C as x}from"./ComposedChart-BhLtmUPl.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B7kVn-Vr.js";import{L as a}from"./Line-D7ubBwsw.js";import{X as c}from"./XAxis-6v1qINx9.js";import{T as g}from"./Tooltip-Cq02JSf_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bgd2AX0L.js";import"./get-DkFe6FfX.js";import"./Label-CMuqwkr9.js";import"./Text-CQH0Ck60.js";import"./ZIndexLayer-CAfVkCXZ.js";import"./index-BiZmm2Y1.js";import"./index-f2BJzloM.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DaJNCWAd.js";import"./redux-toolkit.esm-n4d9Uqsd.js";import"./axisSelectors-B1JXGpvH.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-7mVfU_WG.js";import"./tags-1ets24TJ.js";import"./Layer-RDFSuYCX.js";import"./types-DxdfV9KU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Cvnb3WRT.js";import"./index-C39LI1jw.js";import"./index-a5ebXy6N.js";import"./RechartsWrapper-sYeYUXo2.js";import"./index-DnVI1-I9.js";import"./fillDefinitions-DIxZ55D5.js";import"./CartesianChart-BV8KwHLT.js";import"./chartDataContext-X-DlcazK.js";import"./CategoricalChart-C2SffQYK.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CIMpQ1Us.js";import"./Rectangle-DOaW18mZ.js";import"./useAnimationId-DY94fO1i.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Da_8nJGI.js";import"./tooltipContext-CyKvaJw7.js";import"./ErrorBarContext-Bq_oLi21.js";import"./activeStyles-x7tEhHcQ.js";import"./SetGraphicalItem-C-Ktphp1.js";import"./getZIndexFromUnknown-BdxDG6nP.js";import"./useEffectiveDataKey-BSKASNcL.js";import"./getRadiusAndStrokeWidthFromDot-Cu0vNlhC.js";import"./Curve-C_xw9hC9.js";import"./step-NiqIamx1.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BFdXJlEP.js";import"./Dot-1cF6Bx9d.js";import"./Symbols-D8JvqGl0.js";import"./symbol-DMJMCF9K.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-18jKp-kB.js";import"./Sector-t_uwVoeu.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
