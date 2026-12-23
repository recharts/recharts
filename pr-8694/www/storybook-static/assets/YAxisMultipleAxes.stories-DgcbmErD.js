import{R as t}from"./iframe-DYYuZCZS.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CJdt2iJv.js";import{R as l}from"./zIndexSlice-yfvzA1mX.js";import{C as x}from"./ComposedChart-CjkQm89X.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CykuyUxc.js";import{L as a}from"./Line-C6upWN2u.js";import{X as c}from"./XAxis-P7lX4zRn.js";import{T as g}from"./Tooltip-0LjYE39n.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DJEOKx69.js";import"./get-DkFe6FfX.js";import"./Label-BlYmMk0d.js";import"./Text-C1kVemD1.js";import"./ZIndexLayer-D1gLYWsL.js";import"./index-DpTf6a3Q.js";import"./index-B_cZDBpE.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-D8iXkLGd.js";import"./redux-toolkit.esm-BD4_334G.js";import"./axisSelectors-CHiohvx5.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DBy9meN9.js";import"./tags-1ets24TJ.js";import"./Layer-ha00ESEQ.js";import"./types-E17i3A0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CA-rjRlz.js";import"./index-fbfwLtJh.js";import"./index-DkhS0MM0.js";import"./RechartsWrapper-CDrGCXyh.js";import"./index-fSUBMeYJ.js";import"./fillDefinitions-DEdbRqSS.js";import"./CartesianChart-DHt8BCc9.js";import"./chartDataContext-B2viTni4.js";import"./CategoricalChart-Dp9NOzoJ.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DalEWlOE.js";import"./Rectangle-C9_aGEgF.js";import"./useAnimationId-DkEMw7Ih.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-geei6-s4.js";import"./tooltipContext-Mm9DHr9b.js";import"./ErrorBarContext-D4Bdfn37.js";import"./activeStyles-L24P-zTj.js";import"./SetGraphicalItem-Co77mLp5.js";import"./getZIndexFromUnknown-DwSI9JWJ.js";import"./useEffectiveDataKey-CoQZ6l1M.js";import"./useIsDotOffScreen-Bt5L2Lor.js";import"./Curve-DguIIreP.js";import"./step-BYbQY94L.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CCld44aS.js";import"./Dot-D67rKDuv.js";import"./Symbols-CsN5wkmr.js";import"./symbol-Dv0xUUqm.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B9dzqoc_.js";import"./Sector-DR7W7Rjs.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
