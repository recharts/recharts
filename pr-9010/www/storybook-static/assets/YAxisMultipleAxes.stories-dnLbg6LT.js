import{R as t}from"./iframe-DOFXBUHC.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BOYoBhsd.js";import{R as l}from"./zIndexSlice-CRbPziY0.js";import{C as x}from"./ComposedChart-FRJKyxz0.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-VZIWwa-r.js";import{L as a}from"./Line-BMAQhuLJ.js";import{X as c}from"./XAxis-CMHs6tXJ.js";import{T as g}from"./Tooltip-CTI0zdvS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C6UvMeQz.js";import"./get-DkFe6FfX.js";import"./Label-Baf5i-rt.js";import"./Text-BwBxeqXo.js";import"./ZIndexLayer-DHoUqX5-.js";import"./index-BW89aQyO.js";import"./index-D5_-e1Oz.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DXhPeylc.js";import"./redux-toolkit.esm-C7KX7jYx.js";import"./zoomAnimationRegistry-C6rfwx3T.js";import"./renderedTicksSlice-0rA5DK-n.js";import"./index-Bj70pP2N.js";import"./index-BSg0n_5S.js";import"./axisSelectors-Qg4Mp-0P.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-Bd6ttHxq.js";import"./tags-1ets24TJ.js";import"./Layer-CWz3nSCI.js";import"./types-ByodU_vx.js";import"./getTicks-BC1GB_En.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-C3hf4TPu.js";import"./index-BNjXr2vn.js";import"./fillDefinitions-DtBPar-K.js";import"./CartesianChart-C5_HzZiC.js";import"./chartDataContext-xqTdmFEK.js";import"./CategoricalChart-CTgFpcTU.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B2aTvo1A.js";import"./Rectangle-DiIIumQ8.js";import"./useAnimationId-bDF2df1P.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-aK8Q3Fth.js";import"./tooltipContext-ClQeWs49.js";import"./ErrorBarContext-bU43SUoB.js";import"./activeRowSelectors-B5QydLa5.js";import"./activeStyles-DpOhk2Cj.js";import"./SetGraphicalItem-DC1lCmSE.js";import"./getZIndexFromUnknown-CzinfsGM.js";import"./useEffectiveDataKey-pxhFCUx2.js";import"./combineBarPosition-BzxoJvl7.js";import"./Curve-DrtDPutl.js";import"./step-CmhrrOkn.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CyFDICuS.js";import"./Dot-Bw0j5Usk.js";import"./Symbols-C8KMTkE2.js";import"./symbol-RmSAtndt.js";import"./useIsDotOffScreen-C8ratADd.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-AYb4Heth.js";import"./Sector-C1cOcRIy.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
