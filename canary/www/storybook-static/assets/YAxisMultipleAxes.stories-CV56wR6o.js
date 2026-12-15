import{R as t}from"./iframe-C6rtdvrr.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DuQ0HEAf.js";import{R as l}from"./zIndexSlice-CAtbq6kZ.js";import{C as x}from"./ComposedChart-BOAKUJpE.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B4xDRjHG.js";import{L as a}from"./Line-BmHAJDFs.js";import{X as c}from"./XAxis-DQIG-gZJ.js";import{T as g}from"./Tooltip-BzJ1ry76.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_TYd-U8.js";import"./get-DkFe6FfX.js";import"./Label-D8OibOcd.js";import"./Text-D-G6hgQz.js";import"./ZIndexLayer-Cwjfm-Td.js";import"./index-C-3Q-qhz.js";import"./index-DRIVojrj.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_YbKHbOK.js";import"./redux-toolkit.esm-BJJWI0fs.js";import"./axisSelectors-C__LBaES.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bbz9fwX8.js";import"./tags-1ets24TJ.js";import"./Layer-Difq_HEb.js";import"./types-BYFbzAZG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C4i5u1o2.js";import"./index-MNt2Kaw9.js";import"./index-BpDtn1Ab.js";import"./RechartsWrapper-C6iFmszv.js";import"./index-DX7c2QvY.js";import"./fillDefinitions-D9Y3d7U0.js";import"./CartesianChart-BGXm9iJ5.js";import"./chartDataContext-Cy2bhdzf.js";import"./CategoricalChart-Dq6d53PN.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C8QHsINv.js";import"./Rectangle-CYa66x9u.js";import"./useAnimationId-Cq4k_kMn.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DRO_6WAC.js";import"./tooltipContext-CkfxN4hu.js";import"./ErrorBarContext-T0cux4L6.js";import"./activeStyles-8d7Ue8H5.js";import"./SetGraphicalItem-C7p1M_XZ.js";import"./getZIndexFromUnknown-D9CNIkgr.js";import"./useEffectiveDataKey-LFTnL6XV.js";import"./getRadiusAndStrokeWidthFromDot-DcZvGdzc.js";import"./Curve-DScvHuZL.js";import"./step-B1vmTUNL.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CvMZP7yA.js";import"./Dot-C1VocsLl.js";import"./Symbols-BS9bzdh4.js";import"./symbol-EfeLkonW.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BzhJSRrU.js";import"./Sector-BV33IzMv.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
