import{R as t}from"./iframe-D40O-wjr.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CQHihiq2.js";import{R as l}from"./zIndexSlice-BhUcgJ6J.js";import{C as x}from"./ComposedChart-Bozf8Vjv.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CiCFSyng.js";import{L as a}from"./Line-DG01NDKD.js";import{X as c}from"./XAxis-DLuchv_V.js";import{T as g}from"./Tooltip-VgTks6QS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXgBZ3CW.js";import"./get-DkFe6FfX.js";import"./Label-DvSJ1MAe.js";import"./Text-QPI2lbTJ.js";import"./ZIndexLayer-Dj1imSSw.js";import"./index-Curkt-lX.js";import"./index-C9d8XSTY.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B2oj8AA0.js";import"./redux-toolkit.esm-BkF9H2FT.js";import"./axisSelectors-DlGrGC91.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DLyx57xM.js";import"./tags-1ets24TJ.js";import"./Layer-B1jguOSM.js";import"./types-D4l3rQ64.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CG-tNfIN.js";import"./index-C6BliaPd.js";import"./index-3HBkT2WV.js";import"./RechartsWrapper-BrfIaSOD.js";import"./index-C21tSE_O.js";import"./fillDefinitions-DVDd3l2T.js";import"./CartesianChart-rLdqA2vX.js";import"./chartDataContext-BKJG-f9w.js";import"./CategoricalChart-dO4V8qkQ.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Cyd_n6j_.js";import"./Rectangle-CMLpG_bl.js";import"./useAnimationId-Bry2zIu8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Jw_aQvyV.js";import"./tooltipContext-C5O6HK2E.js";import"./ErrorBarContext-Bo_UitSA.js";import"./activeStyles-CDAyN_jb.js";import"./SetGraphicalItem-Ca2afske.js";import"./getZIndexFromUnknown-BUh2t3fy.js";import"./useEffectiveDataKey-Bty1FuBK.js";import"./getRadiusAndStrokeWidthFromDot-Hs-h_RAD.js";import"./Curve-QQANoJor.js";import"./step-CdfEJACR.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C3zcWGxp.js";import"./Dot-CweAecLh.js";import"./Symbols-1Uepkjvq.js";import"./symbol-C6KzaWa9.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DC0D5Dpo.js";import"./Sector-C3JuJWQ4.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
