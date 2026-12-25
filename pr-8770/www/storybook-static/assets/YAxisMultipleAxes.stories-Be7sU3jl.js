import{R as t}from"./iframe-CUOcZ7-y.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-C2E2X2LO.js";import{R as l}from"./zIndexSlice-D7sLOh3C.js";import{C as x}from"./ComposedChart-DqdDdQTC.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DzGm7c6s.js";import{L as a}from"./Line-NYaGu0O_.js";import{X as c}from"./XAxis-DWePWK_X.js";import{T as g}from"./Tooltip-MkPVwwrP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BbiufCvh.js";import"./get-DkFe6FfX.js";import"./Label-CKmVEHYH.js";import"./Text-CDRysOwJ.js";import"./ZIndexLayer-aFfbGHsr.js";import"./index-huZrJbzC.js";import"./index-CWinYF8s.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CDLfRhCv.js";import"./redux-toolkit.esm-CZrG8pxK.js";import"./axisSelectors-CacJofA_.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-TpTBwut3.js";import"./tags-1ets24TJ.js";import"./Layer-pRH1dFyo.js";import"./types-oLPF9o_D.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DVQN4dDR.js";import"./index-BXhhTtWB.js";import"./index-Bm_tTW9J.js";import"./RechartsWrapper-GtX1FCWx.js";import"./index-pRo8y8JI.js";import"./fillDefinitions-D4V5rAYV.js";import"./CartesianChart-BbfjN53p.js";import"./chartDataContext-B8ytyL7b.js";import"./CategoricalChart-CZeANZnR.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DKZH49Kn.js";import"./Rectangle-BfAWvAdJ.js";import"./useAnimationId-xBJtgWeF.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-NhwvBfak.js";import"./tooltipContext-DZw1iZR-.js";import"./ErrorBarContext-pLRve18a.js";import"./activeStyles-Bz5oJTHy.js";import"./SetGraphicalItem-B-_o5FgC.js";import"./getZIndexFromUnknown-LyCFHd2K.js";import"./useEffectiveDataKey-DmDjsr6A.js";import"./useIsDotOffScreen-BFsKKDtZ.js";import"./Curve-DvrveXnb.js";import"./step-tD2NeLNL.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C0MmyPC-.js";import"./Dot-DiUcoiRj.js";import"./Symbols-D74FJoSx.js";import"./symbol-Cxde0Dbu.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-6ooit3yo.js";import"./Sector-c4-npozW.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
