import{R as e}from"./iframe-BHLxsErv.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DEjSL58n.js";import{R as h}from"./zIndexSlice-DuDl7J_K.js";import{C as g}from"./ComposedChart-Bf1UyQri.js";import{L as x}from"./Line-DEnfD6qd.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-Dlnc71xB.js";import{T as V}from"./Tooltip-CbYdB4Ls.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D9_D9oSG.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-D8nBq3x0.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-CtwsjVi9.js";import"./index-BjsgDy_G.js";import"./index-D7JqYC0Q.js";import"./Layer-hnLUSUm6.js";import"./Text-uakaZCNy.js";import"./ZIndexLayer-R7LIoUs5.js";import"./Label-B_JJDc6x.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BVg74C6H.js";import"./types-CkIphJwW.js";import"./getTicks-D_KEvp6M.js";import"./zoomAnimationRegistry-eQsvJYuJ.js";import"./renderedTicksSlice-BW21iHxV.js";import"./index-C---9BIn.js";import"./index-BdlNd7s7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./axisSelectors-C11jLlUn.js";import"./RechartsWrapper-DCysvE-S.js";import"./index-BOQmqhVE.js";import"./fillDefinitions-DN6vvyj6.js";import"./CartesianChart-Dy49GS_Z.js";import"./chartDataContext-CwSwdA2l.js";import"./CategoricalChart-rpCNmgFu.js";import"./once-Cymp7K-m.js";import"./Curve-CEuyBIoi.js";import"./step-C4csAETq.js";import"./path-BBMZd4YL.js";import"./useAnimationId-aE4OO7Af.js";import"./dataEntryStyles-sfY_t1NW.js";import"./ActivePoints-CPHZ-MO1.js";import"./Dot-BS0umqqY.js";import"./Symbols-DvZe4G0d.js";import"./symbol-DNw_H4SP.js";import"./activeStyles-KUjTZ6J0.js";import"./ErrorBarContext-C-RldK80.js";import"./SetGraphicalItem-Ct-_mR2V.js";import"./useIsDotOffScreen-X0gmG9Ya.js";import"./ActiveShapeUtils-CaHnkh7P.js";import"./useEffectiveDataKey-6EC-OI0a.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CD6vcxBw.js";import"./Rectangle-KHE_tjWQ.js";import"./util-Dxo8gN5i.js";import"./Sector-a4p62QOp.js";const Pt={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},jt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,jt as __namedExportsOrder,Pt as default};
