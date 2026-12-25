import{R as e}from"./iframe-CUOcZ7-y.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DWePWK_X.js";import{R as h}from"./zIndexSlice-D7sLOh3C.js";import{C as g}from"./ComposedChart-DqdDdQTC.js";import{L as x}from"./Line-NYaGu0O_.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-MkPVwwrP.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BbiufCvh.js";import"./get-DkFe6FfX.js";import"./CartesianAxis-TpTBwut3.js";import"./tags-1ets24TJ.js";import"./redux-toolkit.esm-CZrG8pxK.js";import"./index-huZrJbzC.js";import"./index-CWinYF8s.js";import"./Layer-pRH1dFyo.js";import"./Text-CDRysOwJ.js";import"./ZIndexLayer-aFfbGHsr.js";import"./Label-CKmVEHYH.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CDLfRhCv.js";import"./types-oLPF9o_D.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DVQN4dDR.js";import"./index-BXhhTtWB.js";import"./index-Bm_tTW9J.js";import"./axisSelectors-CacJofA_.js";import"./RechartsWrapper-GtX1FCWx.js";import"./index-pRo8y8JI.js";import"./fillDefinitions-D4V5rAYV.js";import"./CartesianChart-BbfjN53p.js";import"./chartDataContext-B8ytyL7b.js";import"./CategoricalChart-CZeANZnR.js";import"./useIsDotOffScreen-BFsKKDtZ.js";import"./dataEntryStyles-DKZH49Kn.js";import"./Curve-DvrveXnb.js";import"./step-tD2NeLNL.js";import"./path-BBMZd4YL.js";import"./useAnimationId-xBJtgWeF.js";import"./ActivePoints-C0MmyPC-.js";import"./Dot-DiUcoiRj.js";import"./Symbols-D74FJoSx.js";import"./symbol-Cxde0Dbu.js";import"./activeStyles-Bz5oJTHy.js";import"./ErrorBarContext-pLRve18a.js";import"./SetGraphicalItem-B-_o5FgC.js";import"./ActiveShapeUtils-NhwvBfak.js";import"./useEffectiveDataKey-DmDjsr6A.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-6ooit3yo.js";import"./Rectangle-BfAWvAdJ.js";import"./util-Dxo8gN5i.js";import"./Sector-c4-npozW.js";const Ht={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},It=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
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
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,It as __namedExportsOrder,Ht as default};
